import { Phone, MapPin, Building2, Clock, Mail, AtSign, MessageCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from '../components/ContactForm';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import { BRAND, SEO_META } from '../data/siteContent';

export default function Contact() {
  return (
    <div>
      <SeoHead
        title={SEO_META.contact.title}
        description={SEO_META.contact.description}
      />

      <PageBanner
        editionLabel="CONTACT &amp; BOOKING"
        title="Let's get your registration done right."
        subtitle="Reach out by phone, WhatsApp or the enquiry form below for property verification, drafting and registration support in Coimbatore."
      />

      <section className="section-paper">
        <div className="container">
          <div className="contact-split-grid">
            <div className="contact-info-col">
              <div className="archival-frame contact-details-card">
                <span className="typewriter-label" style={{ color: 'var(--color-deep-gold)' }}>
                  OFFICE &amp; DIRECT DESK
                </span>
                <h2 style={{ marginTop: '0.5rem', fontSize: '1.75rem' }}>
                  {BRAND.name}
                </h2>

                <div className="contact-detail-rows">
                  <div className="contact-detail-row">
                    <Phone size={17} />
                    <div>
                      <span className="detail-label">Phone / WhatsApp</span>
                      <a href={BRAND.phoneHref} className="detail-val">
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <MapPin size={17} />
                    <div>
                      <span className="detail-label">Location</span>
                      <span className="detail-val">{BRAND.location}</span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Building2 size={17} />
                    <div>
                      <span className="detail-label">Full Address</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.addressPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Clock size={17} />
                    <div>
                      <span className="detail-label">Working Hours</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.workingHoursPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <Mail size={17} />
                    <div>
                      <span className="detail-label">Email</span>
                      <span className="detail-val placeholder-text">
                        {BRAND.emailPlaceholder}
                      </span>
                    </div>
                  </div>

                  <div className="contact-detail-row">
                    <AtSign size={17} />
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
                <MapPin size={22} />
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

      <ClosingCTABand />
    </div>
  );
}
