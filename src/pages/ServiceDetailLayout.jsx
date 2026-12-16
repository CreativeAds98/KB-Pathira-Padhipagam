import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import { BRAND, NAV_SERVICES } from '../data/siteContent';
import './ServiceDetailLayout.css';

export default function ServiceDetailLayout({
  title,
  seoTitle,
  seoDescription,
  headline,
  intro,
  image,
  imageAlt,
  imageCaption,
  checklistTitle,
  items,
  bulletDocs,
  whyItMatters,
  closingText,
  rateNote,
  ctaText,
  currentPath,
}) {
  const otherServices = NAV_SERVICES.filter((s) => s.path !== currentPath);

  return (
    <div>
      <SeoHead title={seoTitle} description={seoDescription} />

      <PageBanner
        editionLabel="SERVICE DETAIL • COIMBATORE"
        title={title}
        subtitle={headline}
        parentLink={{ label: 'Services', path: '/services' }}
      />

      <section className="section-paper">
        <div className="container">
          <div className="service-detail-grid">
            {/* Main Editorial Content */}
            <div className="service-detail-main">
              <div className="sepia-photo-frame service-detail-hero-img">
                <img src={image} alt={imageAlt} />
                {imageCaption && (
                  <div className="sepia-photo-caption">{imageCaption}</div>
                )}
              </div>

              <p className="service-detail-intro">{intro}</p>

              {items && items.length > 0 && (
                <div className="archival-frame service-detail-checklist">
                  {checklistTitle && (
                    <span
                      className="typewriter-label"
                      style={{ color: 'var(--color-deep-gold)', marginBottom: '0.85rem' }}
                    >
                      {checklistTitle}
                    </span>
                  )}
                  <ul className="service-check-items">
                    {items.map((item) => (
                      <li key={item.term}>
                        <CheckCircle size={17} />
                        <span>
                          <strong>{item.term}</strong> {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {bulletDocs && bulletDocs.length > 0 && (
                <div className="archival-frame service-detail-checklist">
                  {checklistTitle && (
                    <span
                      className="typewriter-label"
                      style={{ color: 'var(--color-deep-gold)', marginBottom: '0.85rem' }}
                    >
                      {checklistTitle}
                    </span>
                  )}
                  <ul className="service-check-items">
                    {bulletDocs.map((doc) => (
                      <li key={doc}>
                        <CheckCircle size={17} />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {whyItMatters && (
                <div className="service-callout-box">
                  <strong>Why it matters:</strong> {whyItMatters}
                </div>
              )}

              {rateNote && (
                <div className="service-callout-box">
                  <strong>Official Rate Policy:</strong> {rateNote}
                </div>
              )}

              {closingText && <p className="service-closing-p">{closingText}</p>}

              <div className="service-cta-strip">
                <p>{ctaText || `Need assistance with ${title}? Reach out to our Coimbatore desk.`}</p>
                <div className="service-cta-btns">
                  <a href={BRAND.phoneHref} className="btn btn-gold">
                    <Phone size={15} />
                    <span>Call {BRAND.phoneDisplay}</span>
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
            </div>

            {/* Sidebar: Other Services & Direct Enquiry */}
            <aside className="service-detail-sidebar">
              <div className="archival-frame sidebar-nav-card">
                <span className="typewriter-label" style={{ color: 'var(--color-deep-gold)' }}>
                  ALL DOCUMENTATION SERVICES
                </span>
                <hr className="rule-gold-double" />
                <ul className="sidebar-service-links">
                  {otherServices.map((srv) => (
                    <li key={srv.path}>
                      <Link to={srv.path}>
                        <span>{srv.title}</span>
                        <ArrowRight size={14} className="arrow-icon" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-contact-card">
                <span className="typewriter-label">BOOK A DOCUMENT REVIEW</span>
                <h3>Speak With Our Team</h3>
                <p>
                  Share your property documents for confidential review and clear
                  guidance before registration.
                </p>
                <Link to="/contact" className="btn btn-ink" style={{ width: '100%' }}>
                  <span>Submit an Enquiry</span>
                  <ArrowRight size={15} className="arrow-icon" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
