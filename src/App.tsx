import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutWorkPage } from './pages/AboutWorkPage';
import { ContactPage } from './pages/ContactPage';
import { PageRoute } from './data/businessData';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Jess Cleaning — Residential Cleaning in Sooke & Greater Victoria, BC',
    description:
      'Thoughtful residential cleaning with attention to detail. Deep cleaning, move-in/move-out cleaning, and post-construction clean-ups across Sooke, Langford, Victoria, and Sidney.',
  },
  '/services': {
    title: 'Cleaning Services & Booking Policy | Jess Cleaning — Sooke & Victoria, BC',
    description:
      'Explore One-Time Deep Cleans, Move-In/Move-Out Cleans, and Post-Construction Clean-Ups. Services booked after a complimentary 30-minute walkthrough.',
  },
  '/about': {
    title: 'About Jess, Gallery & Reviews | Jess Cleaning — 5.0/5 on Setmore',
    description:
      'Meet Jess of Jess Cleaning in Sooke, BC. View authentic before-and-after cleaning transformations, rates gallery, and 84 verified 5.0/5 Setmore reviews.',
  },
  '/contact': {
    title: 'Contact & Request a Walkthrough | Jess Cleaning — +1 250-858-0577',
    description:
      'Request a complimentary 30-minute walkthrough across Sooke, Langford, Victoria, and Sidney, BC. Call +1 250-858-0577 or email jess.cleaning.srvs@gmail.com.',
  },
};

function parseRoute(pathname: string): PageRoute {
  if (pathname === '/services') return '/services';
  if (pathname === '/about') return '/about';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onPop = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    const onQuota = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('gmp-quota-exceeded', onQuota);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route]);

  const navigate = (nextRoute: PageRoute, serviceOption?: string) => {
    if (serviceOption) {
      setPreselectedService(serviceOption);
    } else if (nextRoute !== '/contact') {
      setPreselectedService(undefined);
    }

    if (nextRoute === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', nextRoute);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF6] text-[#344740]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentRoute={route} onNavigate={(r) => navigate(r)} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/services' && <ServicesPage onNavigate={navigate} />}
        {route === '/about' && <AboutWorkPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage preselectedService={preselectedService} />}
      </main>

      <Footer onNavigate={(r) => navigate(r)} />
    </div>
  );
}
