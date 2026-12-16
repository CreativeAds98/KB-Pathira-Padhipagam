import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, FileCheck2, Scale } from 'lucide-react';
import heroSlide1 from '../assets/hero/hero-tn-chettinad-home.jpg';
import heroSlide2 from '../assets/hero/hero-tn-temple-town.jpg';
import heroSlide3 from '../assets/hero/hero-tn-agricultural-land.jpg';
import { BRAND } from '../data/siteContent';
import './Hero.css';

const HERO_SLIDES = [
  {
    src: heroSlide1,
    label: 'Tamil Nadu Chettinad Heritage Property & Deed',
  },
  {
    src: heroSlide2,
    label: 'Tamil Nadu Heritage Colonnade & Registers',
  },
  {
    src: heroSlide3,
    label: 'Coimbatore Estate & Western Ghats Land Survey',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-masthead">
      {/* Crossfading 3-Slide Background + Warm Parchment Left Blend */}
      <div className="hero-bg-wrap" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].src}
            src={HERO_SLIDES[activeSlide].src}
            alt=""
            className="hero-bg-img"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="hero-sepia-overlay" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-editorial-grid">
          {/* Left Column: Two-Tone Editorial Headline */}
          <div className="hero-left">
            <motion.h1
              className="hero-headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-headline-dark">Registrations</span>
              <br />
              <span className="hero-headline-gold">Done Right.</span>
            </motion.h1>

            <motion.div
              className="hero-filigree-divider"
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              aria-hidden="true"
            >
              <span className="filigree-line" />
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                <path
                  d="M12 1C13.8 3.5 16.5 4.8 22 6C16.5 7.2 13.8 8.5 12 11C10.2 8.5 7.5 7.2 2 6C7.5 4.8 10.2 3.5 12 1Z"
                  stroke="#B8860B"
                  strokeWidth="1.2"
                  fill="rgba(201,162,39,0.25)"
                />
              </svg>
              <span className="filigree-line" />
            </motion.div>

            <motion.p
              className="hero-subheadline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
            >
              From document review to registration completion, we handle your property
              paperwork in Coimbatore with clarity, care and complete confidentiality.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <a href={BRAND.phoneHref} className="btn btn-gold">
                <Phone size={15} strokeWidth={1.8} />
                <span>Call Now: {BRAND.phoneDisplay}</span>
              </a>

              <Link to="/contact" className="btn btn-outline">
                <FileCheck2 size={15} strokeWidth={1.8} />
                <span>Book a Document Review</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Gold Scalloped Ribbon Seal */}
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, scale: 0.88, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gold-ribbon-seal" aria-label="Registration Done Right Seal">
              <div className="ribbon-tails" aria-hidden="true">
                <span className="ribbon-tail ribbon-tail-left" />
                <span className="ribbon-tail ribbon-tail-right" />
              </div>
              <div className="gold-seal-disc">
                <div className="gold-seal-ring">
                  <Scale size={24} strokeWidth={1.6} className="seal-scale-icon" />
                  <span className="seal-stars">★ ★</span>
                  <strong className="seal-main-label">
                    REGISTRATION
                    <br />
                    DONE RIGHT
                  </strong>
                  <span className="seal-laurel">✦ COIMBATORE ✦</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Slide Dots */}
        <div className="hero-slide-dots" role="tablist" aria-label="Hero showcase slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={slide.label}
              className={`hero-slide-dot ${activeSlide === idx ? 'is-active' : ''}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
