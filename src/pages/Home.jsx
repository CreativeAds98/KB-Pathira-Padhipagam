import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Clock,
  FileText,
  UserRound,
  ShieldCheck,
  MapPin,
  Check,
  Phone,
  MessageCircle,
  AtSign,
  Mail,
  ArrowRight,
  Building2,
  Award,
} from 'lucide-react';

import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ServicePanel from '../components/ServicePanel';
import ProcessTimeline from '../components/ProcessTimeline';
import TestimonialSlider from '../components/TestimonialSlider';
import FAQAccordion from '../components/FAQAccordion';
import ContactForm from '../components/ContactForm';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';

import vintageDeedsImg from '../assets/documents/vintage-deeds.jpg';
import consultationImg from '../assets/documents/consultation.jpg';
import fountainPenImg from '../assets/documents/fountain-pen-signing.jpg';
import heritageHomeImg from '../assets/property/heritage-home.jpg';
import landPlotImg from '../assets/property/land-plot.jpg';
import southIndiaArchImg from '../assets/architecture/south-india-architecture.jpg';
import antiqueLandGrantImg from '../assets/documents/antique-land-grant.jpg';

import {
  BRAND,
  TRUST_STRIP_ITEMS,
  CORE_SERVICES,
  PROCESS_PREVIEW_STEPS,
  ABOUT_CONTENT,
  SERVICES_OVERVIEW,
  SERVICE_DETAILS,
  HOW_IT_WORKS,
  WHY_CHOOSE_KB,
  FAQ_ITEMS,
  SEO_META,
} from '../data/siteContent';

import './Home.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TRUST_ICONS = {
  Clock,
  FileText,
  UserRound,
  ShieldCheck,
  MapPin,
};

export default function Home() {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('.eight-steps-grid .step-ledger-card', {
        opacity: 0,
        y: 18,
        scale: 0.94,
        duration: 0.4,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.eight-steps-grid',
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="home-page">
      <SeoHead title={SEO_META.home.title} description={SEO_META.home.description} />

      {/* SECTION 01 — HERO / NEWSPAPER MASTHEAD */}
      <Hero />

      {/* SECTION 02 — TRUST STRIP */}
      <section className="trust-strip-section" aria-label="Trust Credentials">
        <div className="container">
          <div className="trust-strip-grid">
            {TRUST_STRIP_ITEMS.map((item) => {
              const Icon = TRUST_ICONS[item.icon] || ShieldCheck;
              return (
                <div key={item.label} className="trust-strip-item">
                  <div className="icon-frame icon-frame-round">
                    <Icon size={17} strokeWidth={1.65} />
                  </div>
                  <div className="trust-strip-text">
                    <span>{item.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — INTRODUCTION + 4-COLUMN CORE SERVICES */}
      <section className="section-paper">
        <div className="container">
          <div className="intro-core-grid gsap-reveal">
            <div className="intro-editorial-col col-divider-right">
              <h2 className="editorial-heading intro-heading">
                Buying or selling property? Don&rsquo;t leave it to chance.
              </h2>
              <p className="intro-lead-para">
                A property may look perfect on the surface, yet hidden issues in ownership,
                survey records, access rights or loan status can lead to serious legal
                trouble later. At KB Pathira Padhipagam, we check every important detail
                before you register, so you can sign with confidence.
              </p>
              <Link to="/services" className="btn btn-outline">
                <span>Explore All Services</span>
                <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </div>

            <div className="core-services-col">
              <div className="core-services-header">
                <h2 className="editorial-heading core-services-heading">
                  Our Core Services
                </h2>
              </div>
              <div className="core-services-four-row">
                {CORE_SERVICES.map((srv) => (
                  <ServicePanel key={srv.id} service={srv} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — PROCESS PREVIEW */}
      <section className="section-cream">
        <div className="container">
          <SectionTitle title="Our Process Preview" flanked />
          <ProcessTimeline steps={PROCESS_PREVIEW_STEPS} />
        </div>
      </section>

      {/* SECTION 05 — ABOUT KB PATHIRA PADHIPAGAM */}
      <section className="section-paper">
        <div className="container gsap-reveal">
          <SectionTitle title={ABOUT_CONTENT.heading} flanked />

          <div className="about-three-col">
            {/* Column 1: Our Story */}
            <div className="about-col col-divider-right">
              <h3 className="about-subhead">Our Story</h3>
              <p>{ABOUT_CONTENT.story}</p>
              <div className="sepia-photo-frame" style={{ marginTop: '1rem' }}>
                <img
                  src={vintageDeedsImg}
                  alt="Stacked antique property deeds and archival folders"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 2: Our Mission & What We Believe */}
            <div className="about-col col-divider-right">
              <h3 className="about-subhead">Our Mission</h3>
              <blockquote className="editorial-mission-quote">
                {ABOUT_CONTENT.mission}
              </blockquote>

              <h3 className="about-subhead" style={{ marginTop: '1.5rem' }}>
                What We Believe
              </h3>
              <ul className="beliefs-check-list">
                {ABOUT_CONTENT.beliefs.map((b) => (
                  <li key={b.title}>
                    <Check size={15} className="gold-check" />
                    <span>
                      <strong>{b.title}</strong> {b.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: By the Numbers, Team & Credentials */}
            <div className="about-col">
              <h3 className="about-subhead">By the Numbers</h3>
              <div className="numbers-editorial-grid">
                {ABOUT_CONTENT.numbers.map((num) => (
                  <div key={num.value} className="number-box">
                    <strong className="number-value">{num.value}</strong>
                    <span className="number-label">{num.label}</span>
                  </div>
                ))}
              </div>

              <div className="team-cred-row">
                <div className="about-placeholder-panel">
                  <h4>Our Team</h4>
                  <div className="silhouette-pair" aria-hidden="true">
                    <div className="silhouette-box">
                      <UserRound size={22} />
                    </div>
                    <div className="silhouette-box">
                      <UserRound size={22} />
                    </div>
                  </div>
                  <p>[CLIENT TO PROVIDE]</p>
                </div>

                <div className="about-placeholder-panel">
                  <h4>Our Credentials</h4>
                  <div className="silhouette-pair" aria-hidden="true">
                    <div className="silhouette-box" style={{ width: '100%' }}>
                      <Award size={22} />
                    </div>
                  </div>
                  <p>Licensed Coimbatore Practice</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — OUR SERVICES TABLE + PHOTO */}
      <section className="section-cream">
        <div className="container gsap-reveal">
          <SectionTitle
            title={SERVICES_OVERVIEW.heading}
            subtitle={SERVICES_OVERVIEW.intro}
            flanked
          />

          <div className="services-overview-split">
            <div className="services-ledger-table-wrap">
              <table className="services-ledger-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {SERVICES_OVERVIEW.table.map((row) => (
                    <tr key={row.service}>
                      <td className="ledger-td-service">
                        <Link to={row.path}>{row.service}</Link>
                      </td>
                      <td className="ledger-td-covers">
                        <Link to={row.path}>{row.covers}</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sepia-photo-frame">
              <img
                src={consultationImg}
                alt="Property documentation consultant reviewing deeds with clients in Coimbatore"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — ALTERNATING EDITORIAL SERVICE HIGHLIGHTS */}
      <section className="section-paper">
        <div className="container">
          <SectionTitle
            title="Service Highlights"
            subtitle="Detailed legal verification, technical compliance, drafting and stamp duty guidance under one roof."
            flanked
          />

          {/* Highlight 01: Image Left / Content Right */}
          <div className="editorial-highlight-split gsap-reveal">
            <div className="sepia-photo-frame editorial-highlight-photo">
              <img
                src={heritageHomeImg}
                alt="Heritage residential property in Coimbatore"
                loading="lazy"
              />
            </div>
            <div className="editorial-highlight-body">
              <span className="typewriter-label">01 • LEGAL VERIFICATION</span>
              <h3>{SERVICE_DETAILS.dueDiligence.title}</h3>
              <p className="editorial-highlight-lead">
                {SERVICE_DETAILS.dueDiligence.headline}
              </p>
              <p>{SERVICE_DETAILS.dueDiligence.intro}</p>
              <ul className="editorial-check-list">
                {SERVICE_DETAILS.dueDiligence.items.map((item) => (
                  <li key={item.term}>
                    <Check size={15} className="gold-check" />
                    <span>
                      <strong>{item.term}</strong> {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
              <Link to="/services/property-due-diligence" className="highlight-col-link">
                Read Due Diligence Details <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </div>
          </div>

          <hr className="rule-thin editorial-split-rule" />

          {/* Highlight 02: Content Left / Image Right */}
          <div className="editorial-highlight-split editorial-highlight-reverse gsap-reveal">
            <div className="editorial-highlight-body">
              <span className="typewriter-label">02 • TECHNICAL COMPLIANCE</span>
              <h3>{SERVICE_DETAILS.technicalVerification.title}</h3>
              <p className="editorial-highlight-lead">
                {SERVICE_DETAILS.technicalVerification.headline}
              </p>
              <p>{SERVICE_DETAILS.technicalVerification.intro}</p>
              <ul className="editorial-check-list">
                {SERVICE_DETAILS.technicalVerification.items.map((item) => (
                  <li key={item.term}>
                    <Check size={15} className="gold-check" />
                    <span>
                      <strong>{item.term}</strong> {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
              <Link to="/services/technical-verification" className="highlight-col-link">
                Read Technical Verification <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </div>
            <div className="sepia-photo-frame editorial-highlight-photo">
              <img
                src={landPlotImg}
                alt="Demarcated land plot and survey map"
                loading="lazy"
              />
            </div>
          </div>

          <hr className="rule-thin editorial-split-rule" />

          {/* Highlight 03 & 05: Open Two-Column Newspaper Spread */}
          <div className="editorial-two-col-spread gsap-reveal">
            <article className="editorial-spread-col col-divider-right">
              <div className="sepia-photo-frame editorial-spread-thumb">
                <img
                  src={vintageDeedsImg}
                  alt="Antique property deeds and legal examination files"
                  loading="lazy"
                />
              </div>
              <span className="typewriter-label">03 • OWNERSHIP EXAMINATION</span>
              <h3>{SERVICE_DETAILS.ownershipVerification.title}</h3>
              <p>{SERVICE_DETAILS.ownershipVerification.intro}</p>
              <Link to="/services/ownership-verification" className="highlight-col-link">
                Explore Ownership Confirmation <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </article>

            <article className="editorial-spread-col">
              <div className="sepia-photo-frame editorial-spread-thumb">
                <img
                  src={antiqueLandGrantImg}
                  alt="Historical land grant and valuation archive"
                  loading="lazy"
                />
              </div>
              <span className="typewriter-label">05 • VALUATION &amp; CHARGES</span>
              <h3>{SERVICE_DETAILS.stampDuty.title}</h3>
              <p>{SERVICE_DETAILS.stampDuty.intro}</p>
              <p className="editorial-rate-note">{SERVICE_DETAILS.stampDuty.rateNote}</p>
              <Link to="/services/stamp-duty-guidance" className="highlight-col-link">
                Explore Stamp Duty Guidance <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </article>
          </div>

          <hr className="rule-thin editorial-split-rule" />

          {/* Highlight 04: Image Left / Content Right */}
          <div className="editorial-highlight-split gsap-reveal">
            <div className="sepia-photo-frame editorial-highlight-photo">
              <img
                src={fountainPenImg}
                alt="Fountain pen on cream legal agreement"
                loading="lazy"
              />
            </div>
            <div className="editorial-highlight-body">
              <span className="typewriter-label">04 • AGREEMENT DRAFTING</span>
              <h3>{SERVICE_DETAILS.draftingAgreements.title}</h3>
              <p className="editorial-highlight-lead">
                {SERVICE_DETAILS.draftingAgreements.headline}
              </p>
              <p>{SERVICE_DETAILS.draftingAgreements.intro}</p>
              <span className="typewriter-label" style={{ marginBottom: '0.5rem' }}>
                {SERVICE_DETAILS.draftingAgreements.listHeading}
              </span>
              <ul className="editorial-check-list editorial-check-two-col">
                {SERVICE_DETAILS.draftingAgreements.documents.map((doc) => (
                  <li key={doc}>
                    <Check size={15} className="gold-check" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/drafting-agreements" className="highlight-col-link">
                Explore Drafting Services <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — HOW IT WORKS (8 STEPS + CHECKLIST SIDEBAR) */}
      <section className="section-cream">
        <div className="container gsap-reveal">
          <SectionTitle title={HOW_IT_WORKS.heading} flanked />

          <div className="how-it-works-layout">
            <div className="eight-steps-grid">
              {HOW_IT_WORKS.steps.map((s) => (
                <div key={s.number} className="step-ledger-card">
                  <div className="step-num-badge">{Number(s.number)}</div>
                  <div>
                    <h3 className="step-ledger-title">{s.title}</h3>
                    <p className="step-ledger-detail">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="archival-frame checklist-side-panel">
              <h3 className="checklist-box-title">{HOW_IT_WORKS.checklistHeading}</h3>
              <hr className="rule-gold-double" />
              <ul className="checklist-items">
                {HOW_IT_WORKS.checklist.map((item) => (
                  <li key={item}>
                    <Check size={15} className="gold-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="checklist-verify-note">{HOW_IT_WORKS.checklistNote}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 09 — WHY CHOOSE KB PATHIRA PADHIPAGAM */}
      <section className="section-paper">
        <div className="container gsap-reveal">
          <div className="why-choose-grid">
            <div className="sepia-photo-frame">
              <img
                src={southIndiaArchImg}
                alt="Traditional South Indian heritage architecture in Coimbatore"
                loading="lazy"
              />
            </div>

            <div className="why-choose-content">
              <h2 className="editorial-heading" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}>
                {WHY_CHOOSE_KB.heading}
              </h2>
              <hr className="rule-gold-double" style={{ maxWidth: '180px' }} />

              <ul className="why-benefits-two-col">
                {WHY_CHOOSE_KB.benefits.map((b) => (
                  <li key={b.title}>
                    <Check size={16} className="gold-check" />
                    <span>
                      <strong>{b.title}</strong> {b.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="why-closing-italic">{WHY_CHOOSE_KB.closingLine}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 & 11 — TESTIMONIALS & TRUST + FAQ SIDE-BY-SIDE */}
      <section className="section-cream">
        <div className="container gsap-reveal">
          <div className="testimonials-faq-split">
            <div className="testimonials-col">
              <h2 className="editorial-heading" style={{ fontSize: '1.85rem', marginBottom: '1rem' }}>
                Testimonials &amp; Trust
              </h2>
              <TestimonialSlider />
            </div>

            <div className="faq-col">
              <h2 className="editorial-heading" style={{ fontSize: '1.85rem', marginBottom: '1rem' }}>
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — CONTACT */}
      <section className="section-paper" id="contact-section">
        <div className="container gsap-reveal">
          <SectionTitle title="Let's get your registration done right." flanked />

          <div className="contact-split-grid">
            <div className="contact-info-col">
              <div className="archival-frame contact-details-card">
                <div className="contact-two-col-info">
                  <div className="contact-detail-row">
                    <Phone size={16} />
                    <div>
                      <span className="detail-label">Phone / WhatsApp</span>
                      <a href={BRAND.phoneHref} className="detail-val">
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Building2 size={16} />
                    <div>
                      <span className="detail-label">Our Address</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.addressPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <MapPin size={16} />
                    <div>
                      <span className="detail-label">Location</span>
                      <span className="detail-val">{BRAND.location}</span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Clock size={16} />
                    <div>
                      <span className="detail-label">Working Hours</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.workingHoursPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <AtSign size={16} />
                    <div>
                      <span className="detail-label">Instagram</span>
                      <a
                        href={BRAND.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="detail-val"
                      >
                        {BRAND.instagramHandle}
                      </a>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Mail size={16} />
                    <div>
                      <span className="detail-label">Email</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.emailPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="contact-quick-btns">
                  <a href={BRAND.phoneHref} className="btn btn-ink">
                    <Phone size={15} />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="map-placeholder-box">
                <MapPin size={20} />
                <span className="typewriter-label">GOOGLE MAPS EMBED PLACEHOLDER</span>
                <p>
                  Google Maps embed will be activated once the full Coimbatore office
                  address is confirmed by the client.
                </p>
              </div>
            </div>

            <div className="contact-form-col">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CALL TO ACTION */}
      <ClosingCTABand />
    </div>
  );
}
