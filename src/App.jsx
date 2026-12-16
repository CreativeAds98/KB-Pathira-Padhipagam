import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';

import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import PropertyDueDiligence from './pages/PropertyDueDiligence';
import TechnicalVerification from './pages/TechnicalVerification';
import OwnershipVerification from './pages/OwnershipVerification';
import DraftingAgreements from './pages/DraftingAgreements';
import StampDuty from './pages/StampDuty';
import RegistrationSupport from './pages/RegistrationSupport';
import DocumentPreservation from './pages/DocumentPreservation';
import HowItWorks from './pages/HowItWorks';
import WhyChooseKB from './pages/WhyChooseKB';
import Resources from './pages/Resources';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="section-paper" style={{ textAlign: 'center', minHeight: '55vh' }}>
      <div className="container">
        <span className="typewriter-label">ARCHIVE RECORD NOT FOUND • 404</span>
        <h1 className="editorial-heading" style={{ fontSize: '3rem', marginTop: '0.5rem' }}>
          Page Not Found
        </h1>
        <p style={{ maxWidth: '520px', margin: '0 auto 1.75rem' }}>
          The requested page could not be located in our directory. Return to the main
          edition or contact our Coimbatore desk.
        </p>
        <Link to="/" className="btn btn-gold">
          Return to Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="site-wrapper">
          <Header />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/property-due-diligence"
                element={<PropertyDueDiligence />}
              />
              <Route
                path="/services/technical-verification"
                element={<TechnicalVerification />}
              />
              <Route
                path="/services/ownership-verification"
                element={<OwnershipVerification />}
              />
              <Route
                path="/services/drafting-agreements"
                element={<DraftingAgreements />}
              />
              <Route path="/services/stamp-duty-guidance" element={<StampDuty />} />
              <Route
                path="/services/registration-support"
                element={<RegistrationSupport />}
              />
              <Route
                path="/services/document-preservation"
                element={<DocumentPreservation />}
              />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/why-choose-kb" element={<WhyChooseKB />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <ScrollToTopButton />
          <WhatsAppButton />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
