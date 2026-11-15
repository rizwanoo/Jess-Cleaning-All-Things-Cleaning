import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

const CSRF_SECRET = process.env.CSRF_SECRET || 'jess-cleaning-vercel-csrf-fallback-key';

function verifyCsrfToken(token: unknown): boolean {
  if (typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [nonce, issuedAt, signature] = parts;
  if (!nonce || !issuedAt || !signature) return false;
  const payload = `${nonce}.${issuedAt}`;
  const expected = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');
  try {
    const a = Buffer.from(signature, 'hex');
    const b = Buffer.from(expected, 'hex');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  const ts = parseInt(issuedAt, 36);
  if (Number.isNaN(ts) || Date.now() - ts > 12 * 60 * 60 * 1000) return false;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

const ALLOWED_LOCATIONS = new Set([
  'Sooke',
  'Victoria',
  'Langford',
  'Sidney',
  'Greater Victoria',
]);

const ALLOWED_SERVICES = new Set([
  'One-Time Deep Clean ($65/hr)',
  'Move-Out Cleaning ($75/hr)',
  'Move-In Cleaning ($75/hr)',
  'Post-Construction Clean-Up ($75/hr)',
  'Monthly Touch-Up Deep Clean ($55/hr post deep clean)',
  'General / Other Larger Clean (Scope Walkthrough)',
]);

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const existingBody = (req as unknown as { body?: Record<string, unknown> }).body;
  if (existingBody && typeof existingBody === 'object') return existingBody;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  let body: Record<string, unknown> = {};
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request payload.' });
    return;
  }

  const csrfHeader = req.headers['x-csrf-token'];
  const csrfToken = Array.isArray(csrfHeader) ? csrfHeader[0] : csrfHeader || body.csrfToken;
  if (!verifyCsrfToken(csrfToken)) {
    sendJson(res, 403, {
      error: 'Security verification expired. Please refresh the form and try again.',
    });
    return;
  }

  if (sanitizeText(body.website, 100).length > 0) {
    sendJson(res, 400, { error: 'Invalid submission detected.' });
    return;
  }

  const name = sanitizeText(body.name, 100);
  const phone = sanitizeText(body.phone, 40);
  const email = sanitizeText(body.email, 120);
  const location = sanitizeText(body.location, 60);
  const serviceType = sanitizeText(body.serviceType, 100);
  const propertySize = sanitizeText(body.propertySize, 80);
  const preferredDate = sanitizeText(body.preferredDate, 40);
  const details = sanitizeText(body.details, 1500);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (!/^[+\d\s().-]{7,25}$/.test(phone)) fieldErrors.phone = 'Please enter a valid telephone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (!ALLOWED_LOCATIONS.has(location)) fieldErrors.location = 'Please choose a service area in Sooke or Greater Victoria.';
  if (!ALLOWED_SERVICES.has(serviceType)) fieldErrors.serviceType = 'Please select the type of cleaning.';
  if (propertySize.length < 2) fieldErrors.propertySize = 'Please indicate your property size.';
  if (preferredDate.length < 4) fieldErrors.preferredDate = 'Please select a preferred walkthrough date.';

  if (Object.keys(fieldErrors).length > 0) {
    sendJson(res, 400, {
      error: 'Please check the highlighted fields before submitting.',
      fieldErrors,
    });
    return;
  }

  const requestId = `JC-${Date.now().toString(36).toUpperCase()}`;
  let emailDispatched = false;

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'jess.cleaning.srvs@gmail.com';

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || smtpUser,
        to: recipient,
        replyTo: email,
        subject: `Walkthrough Request [${requestId}] — ${name} (${location})`,
        text: [
          `New 30-Minute Walkthrough Request (${requestId})`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Location: ${location}`,
          `Service Type: ${serviceType}`,
          `Property Size: ${propertySize}`,
          `Preferred Walkthrough Date: ${preferredDate}`,
          `Additional Details: ${details || 'None provided'}`,
        ].join('\n'),
      });
      emailDispatched = true;
    } catch (mailErr) {
      console.error('SMTP dispatch failed:', mailErr);
    }
  }

  sendJson(res, 201, {
    requestId,
    emailDispatched,
    message:
      'Your 30-minute walkthrough inquiry has been received. Because all cleaning bookings are confirmed only after an in-person walkthrough, Jess will review your request and follow up within business hours (Mon–Fri, 9:00 AM – 5:00 PM).',
  });
}
