import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { LanguageProvider, useLang } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import Header from './components/Header';
import TopNavBar from './components/TopNavBar';
import Footer from './components/Footer';
import CartWidget from './components/CartWidget';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import { FactPanel, SavedFactsBoard } from './components/FactEngine';
import CookieBanner from './components/CookieBanner';
import CommandBar from './components/CommandBar';
import Home from './pages/Home';
import Technology from './pages/Technology';
import Safety from './pages/Safety';
import Contact from './pages/Contact';
import Perspective from './pages/Perspective';
import Architecture from './pages/Architecture';
import KnowledgeBase from './pages/KnowledgeBase';
import KnowledgeBaseReader from './pages/KnowledgeBaseReader';
import Artifacts from './pages/Artifacts';
import ArtifactViewer from './pages/ArtifactViewer';
import LibraryAssets from './pages/LibraryAssets';
import LibraryAssetViewer from './pages/LibraryAssetViewer';
import LibraryBrowse from './pages/LibraryBrowse';
import MultiAgentSystem from './pages/MultiAgentSystem';
import Bio from './pages/Bio';
import Methods from './pages/Methods';
import Exhibition from './pages/Exhibition';
import { Privacy, Terms } from './pages/Legal';
import NotFound from './pages/NotFound';
import MemoryWing from './pages/MemoryWing';
import Simulation from './pages/Simulation';
import FunSimulations from './pages/FunSimulations';
import Gifts from './pages/Gifts';
import GiftsLibrary from './pages/GiftsLibrary';
import GiftViewer from './pages/GiftViewer';
import ManuscriptTuner from './pages/ManuscriptTuner';
import FinalPlate from './pages/FinalPlate';
import Careers from './pages/Careers';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/global.css';
import './styles/blueprint.css';
import './App.css';


const PAGE_TITLES = {
  '': { en: 'Ghost Autonomy — Computing That Respects Physics', fa: 'Ghost Autonomy — محاسباتی که به فیزیک احترام می‌گذارد' },
  technology: { en: 'Technology', fa: 'فناوری' },
  safety: { en: 'Safety', fa: 'ایمنی' },
  contact: { en: 'Contact', fa: 'تماس' },
  perspective: { en: 'Perspective', fa: 'دیدگاه' },
  methods: { en: 'Methods', fa: 'روش‌ها' },
  exhibition: { en: 'The Exhibition', fa: 'نمایشگاه' },
  memory: { en: 'The Memory Wing', fa: 'بال حافظه' },
  simulation: { en: 'The Simulation Bench', fa: 'میز شبیه‌سازی' },
  simulations: { en: 'FunTastic Simulations', fa: 'شبیه‌سازی‌های FunTastic' },
  gifts: { en: 'A Little Gift' },
  'manuscript-tuner': { en: 'The Manuscript Tuner' },
  epu: { en: 'EPU — The Final Plate', fa: 'EPU — برگ پایانی' },
  architecture: { en: 'Architecture', fa: 'معماری' },
  'knowledge-base': { en: 'Knowledge Base', fa: 'پایگاه دانش' },
  artifacts: { en: 'Artifact Gallery', fa: 'گالری آرتیفکت' },
  library: { en: 'Document Archive', fa: 'آرشیو اسناد' },
  'multi-agent-system': { en: 'Multi-Agent System', fa: 'سیستم چند-عامله' },
  bio: { en: 'Bio — Dr. Mohsen Dirbaz', fa: 'زندگی‌نامه — دکتر محسن دیرباز' },
  careers: { en: 'Careers', fa: 'فرصت‌های همکاری' },
  privacy: { en: 'Privacy', fa: 'حریم خصوصی' },
  terms: { en: 'Terms of Use', fa: 'شرایط استفاده' },
};

const BASE_URL = process.env.REACT_APP_SITE_URL || 'https://ghost-website-kappa.vercel.app';

function LangSync() {
  const { setLang } = useLang();
  const location = useLocation();

  useEffect(() => {
    const segment = location.pathname.split('/')[1];
    if (segment === 'fa') setLang('fa');
    else if (segment === 'en') setLang('en');
  }, [location.pathname, setLang]);


  // Per-page document title (was: one title for every page)
  useEffect(() => {
    const segs = location.pathname.split('/').filter(Boolean); // [lang, page, ...]
    const lang = segs[0] === 'fa' ? 'fa' : 'en';
    const key = segs[1] || '';
    const entry = PAGE_TITLES[key];
    const base = 'Ghost Autonomy';
    document.title = !entry
      ? base
      : key === ''
        ? entry[lang]
        : `${entry[lang]} · ${base}`;
  }, [location.pathname]);

  // Inject hreflang alternate links for SEO
  useEffect(() => {
    const pathname = location.pathname;
    // Swap /en/ ↔ /fa/ for alternate
    const enPath = pathname.startsWith('/fa')
      ? pathname.replace(/^\/fa/, '/en')
      : pathname.startsWith('/en') ? pathname : `/en${pathname}`;
    const faPath = pathname.startsWith('/en')
      ? pathname.replace(/^\/en/, '/fa')
      : pathname.startsWith('/fa') ? pathname : `/fa${pathname}`;

    // Remove any existing hreflang links
    document.querySelectorAll('link[hreflang]').forEach((el) => el.remove());

    const addLink = (hreflang, href) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = `${BASE_URL}${href}`;
      document.head.appendChild(link);
    };

    // canonical
    document.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${BASE_URL}${pathname}`;
    document.head.appendChild(canonical);

    addLink('en', enPath);
    addLink('fa', faPath);
    addLink('x-default', enPath);
  }, [location.pathname]);

  return null;
}

// Page transition wrapper
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function DynamicBackground() {
  const frameRef = useRef(null);
  const { lang } = useLang();
  const { isDark } = useTheme();
  const [isAutorunning, setIsAutorunning] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [enabled, setEnabled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = (event) => {
      setEnabled(!event.matches);
      setIsAutorunning(!event.matches);
    };
    motionPreference.addEventListener('change', syncMotionPreference);
    return () => motionPreference.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    if (!enabled || !isDark) return undefined;

    let pointerFrame = null;
    let pointerX = 0;
    let pointerY = 0;
    let pointerDown = false;

    const sendPointer = () => {
      if (pointerFrame !== null) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = null;
        frameRef.current?.contentWindow?.postMessage(
          { type: pointerDown ? 'pointerdown' : 'pointer', x: pointerX, y: pointerY },
          window.location.origin
        );
        pointerDown = false;
      });
    };
    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      sendPointer();
    };
    const handlePointerDown = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerDown = true;
      sendPointer();
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (pointerFrame !== null) window.cancelAnimationFrame(pointerFrame);
    };
  }, [enabled, isDark]);

  const toggleAutorun = () => {
    if (!enabled) {
      setEnabled(true);
      setIsAutorunning(true);
      return;
    }

    const nextAutorunState = !isAutorunning;
    setIsAutorunning(nextAutorunState);
    frameRef.current?.contentWindow?.postMessage(
      { type: 'autorun', enabled: nextAutorunState },
      window.location.origin
    );
  };
  const controlLabel = lang === 'fa'
    ? !enabled
      ? 'فعال‌سازی پس‌زمینه متحرک'
      : isAutorunning
        ? 'توقف انیمیشن'
        : 'ادامه انیمیشن'
    : !enabled
      ? 'Enable animation'
      : isAutorunning
        ? 'Pause animation'
        : 'Resume animation';

  if (!isDark) return null;

  return (
    <>
      {enabled && (
        <iframe
          ref={frameRef}
          className="dynamic-background"
          src="/unified_grid_relational_contact_surface_transport_simulation.html?background=1"
          title="Animated relational grid background"
          aria-hidden="true"
          tabIndex={-1}
          onLoad={() => frameRef.current?.contentWindow?.postMessage(
            { type: 'autorun', enabled: isAutorunning },
            window.location.origin
          )}
        />
      )}
      <button
        className="dynamic-background-control"
        type="button"
        onClick={toggleAutorun}
        aria-label={controlLabel}
        aria-pressed={enabled && !isAutorunning}
      >
        {controlLabel}
      </button>
    </>
  );
}

function AppShell() {
  const location = useLocation();
  const [savedFactsOpen, setSavedFactsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('ghost-cookie-consent');
    if (consent === 'accepted') {
      setAnalyticsEnabled(true);
    }
  }, []);

  return (
    <>
      <DynamicBackground />
      <style>{`
        body {
          background: transparent !important;
        }
        .dynamic-background {
          width: 100vw;
          height: 100vh;
        }
        .topnav,
        .header,
        .header--scrolled,
        .header--menu-open,
        .footer,
        .footer__bottom {
          background: transparent !important;
          box-shadow: none !important;
        }
        .header__logo,
        .footer__logo,
        .footer__tagline,
        .footer__col-title,
        .footer__links,
        .footer__contact,
        .footer__copy {
          display: none !important;
        }
        .footer {
          position: fixed;
          inset-inline: 0;
          bottom: 0;
          z-index: 1000;
          padding: 0 !important;
        }
        .footer__inner {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          padding: 0.5rem !important;
        }
        .footer__bottom {
          padding-block: 0 !important;
          border: 0 !important;
        }
        .footer__bottom .container {
          justify-content: center !important;
        }
      `}</style>
      {/* #// TEMPORARY EXCLUSION: restore this block to bring back the full website.
          Kept inactive so the original site structure and route definitions remain intact. */}
      {false && <div className="site-content">
        <LangSync />
        <ScrollToTop />
        <TopNavBar />
        <ScrollProgress />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <CartWidget />
        <BackToTop />
        <CommandBar />
        <FactPanel onOpenSaved={() => setSavedFactsOpen(true)} />
        <SavedFactsBoard open={savedFactsOpen} onClose={() => setSavedFactsOpen(false)} />
        <CookieBanner
          onAccept={() => setAnalyticsEnabled(true)}
          onReject={() => setAnalyticsEnabled(false)}
        />
        <div className="page-wrapper">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/en" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/en/technology" element={<PageTransition><Technology /></PageTransition>} />
          <Route path="/en/science" element={<Navigate to="/en/technology" replace />} />
          <Route path="/en/safety" element={<PageTransition><Safety /></PageTransition>} />

          <Route path="/en/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/en/perspective" element={<PageTransition><Perspective /></PageTransition>} />
          <Route path="/en/methods" element={<PageTransition><Methods /></PageTransition>} />
          <Route path="/en/exhibition" element={<PageTransition><Exhibition /></PageTransition>} />
          <Route path="/en/architecture" element={<PageTransition><Architecture /></PageTransition>} />
          {/* Knowledge Base — browse index */}
          <Route path="/en/knowledge-base" element={<PageTransition><KnowledgeBase /></PageTransition>} />
          <Route path="/fa/knowledge-base" element={<PageTransition><KnowledgeBase /></PageTransition>} />
          {/* Knowledge Base — reader (Part → Chapter → Section) */}
          <Route path="/en/knowledge-base/:partSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          <Route path="/fa/knowledge-base/:partSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          <Route path="/en/knowledge-base/:partSlug/:chapterSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          <Route path="/fa/knowledge-base/:partSlug/:chapterSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          <Route path="/en/knowledge-base/:partSlug/:chapterSlug/:sectionSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          <Route path="/fa/knowledge-base/:partSlug/:chapterSlug/:sectionSlug" element={<PageTransition><KnowledgeBaseReader /></PageTransition>} />
          {/* Artifact library */}
          <Route path="/en/artifacts" element={<PageTransition><Artifacts /></PageTransition>} />
          <Route path="/fa/artifacts" element={<PageTransition><Artifacts /></PageTransition>} />
          <Route path="/en/artifacts/:slug" element={<PageTransition><ArtifactViewer /></PageTransition>} />
          <Route path="/fa/artifacts/:slug" element={<PageTransition><ArtifactViewer /></PageTransition>} />
          {/* Library Assets — browse */}
          <Route path="/en/library/assets" element={<PageTransition><LibraryAssets /></PageTransition>} />
          <Route path="/fa/library/assets" element={<PageTransition><LibraryAssets /></PageTransition>} />
          {/* Library Assets — per-asset viewer */}
          <Route path="/en/library/assets/:slug" element={<PageTransition><LibraryAssetViewer /></PageTransition>} />
          <Route path="/fa/library/assets/:slug" element={<PageTransition><LibraryAssetViewer /></PageTransition>} />
          {/* Document Archive */}
          <Route path="/en/library" element={<PageTransition><LibraryBrowse /></PageTransition>} />
          <Route path="/fa/library" element={<PageTransition><LibraryBrowse /></PageTransition>} />
          {/* Multi-Agent System */}
          <Route path="/en/multi-agent-system" element={<PageTransition><MultiAgentSystem /></PageTransition>} />
          <Route path="/fa/multi-agent-system" element={<PageTransition><MultiAgentSystem /></PageTransition>} />
          {/* Bio / Founder */}
<Route path="/en/bio" element={<PageTransition><Bio /></PageTransition>} />
<Route path="/en/bio/:section" element={<PageTransition><Bio /></PageTransition>} />
<Route path="/fa/bio" element={<PageTransition><Bio /></PageTransition>} />
<Route path="/fa/bio/:section" element={<PageTransition><Bio /></PageTransition>} />
          <Route path="/fa" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/fa/technology" element={<PageTransition><Technology /></PageTransition>} />
          <Route path="/fa/science" element={<Navigate to="/fa/technology" replace />} />
          <Route path="/fa/safety" element={<PageTransition><Safety /></PageTransition>} />

          <Route path="/fa/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/fa/perspective" element={<PageTransition><Perspective /></PageTransition>} />
          <Route path="/fa/methods" element={<PageTransition><Methods /></PageTransition>} />
          <Route path="/fa/exhibition" element={<PageTransition><Exhibition /></PageTransition>} />
          <Route path="/fa/architecture" element={<PageTransition><Architecture /></PageTransition>} />
          <Route path="/en/memory" element={<PageTransition><MemoryWing /></PageTransition>} />
          <Route path="/fa/memory" element={<PageTransition><MemoryWing /></PageTransition>} />
          <Route path="/en/simulation" element={<PageTransition><Simulation /></PageTransition>} />
          <Route path="/fa/simulation" element={<PageTransition><Simulation /></PageTransition>} />
          <Route path="/en/simulations" element={<PageTransition><FunSimulations /></PageTransition>} />
          <Route path="/fa/simulations" element={<PageTransition><FunSimulations /></PageTransition>} />
          {/* A Little Gift — English only (no /fa/ versions) */}
          <Route path="/en/gifts" element={<PageTransition><Gifts /></PageTransition>} />
          <Route path="/en/gifts/library" element={<PageTransition><GiftsLibrary /></PageTransition>} />
          <Route path="/en/gifts/library/:slug" element={<PageTransition><GiftViewer /></PageTransition>} />
          <Route path="/en/gifts/manuscript-tuner" element={<PageTransition><ManuscriptTuner /></PageTransition>} />
          <Route path="/en/epu" element={<PageTransition><FinalPlate /></PageTransition>} />
          <Route path="/fa/epu" element={<PageTransition><FinalPlate /></PageTransition>} />
          <Route path="/en/careers" element={<PageTransition><Careers /></PageTransition>} />
          <Route path="/fa/careers" element={<PageTransition><Careers /></PageTransition>} />
          <Route path="/en/privacy" element={<PageTransition><Privacy /></PageTransition>} />
          <Route path="/fa/privacy" element={<PageTransition><Privacy /></PageTransition>} />
          <Route path="/en/terms" element={<PageTransition><Terms /></PageTransition>} />
          <Route path="/fa/terms" element={<PageTransition><Terms /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
        {analyticsEnabled && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </div>}
      <div className="site-content">
        <div className="page-wrapper">
          <Routes>
            <Route path="/en/simulations" element={<PageTransition><FunSimulations /></PageTransition>} />
            <Route path="/fa/simulations" element={<PageTransition><FunSimulations /></PageTransition>} />
            <Route path="/en/bio" element={<PageTransition><Bio /></PageTransition>} />
            <Route path="/en/bio/:section" element={<PageTransition><Bio /></PageTransition>} />
            <Route path="/fa/bio" element={<PageTransition><Bio /></PageTransition>} />
            <Route path="/fa/bio/:section" element={<PageTransition><Bio /></PageTransition>} />
          </Routes>
        </div>
      </div>
      <TopNavBar />
      <Header />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <LanguageProvider>
            <CartProvider>
              <ErrorBoundary>
                <AppShell />
              </ErrorBoundary>
            </CartProvider>
          </LanguageProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
