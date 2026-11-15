import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const CSRF_SECRET = process.env.CSRF_SECRET || 'jess-cleaning-vercel-csrf-fallback-key';

export function createCsrfToken(): string {
  const nonce = crypto.randomBytes(16).toString('hex');
  const issuedAt = Date.now().toString(36);
  const payload = `${nonce}.${issuedAt}`;
  const signature = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');
  return `${payload}.${signature}`;
}

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ token: createCsrfToken() }));
}
