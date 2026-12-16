import { Phone, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import './ClosingCTABand.css';

export default function ClosingCTABand() {
  return (
    <section className="closing-gold-cta">
      <div className="container closing-cta-inner">
        <div className="closing-cta-text">
          <span className="typewriter-label closing-cta-kicker">
            KB PATHIRA PADHIPAGAM • COIMBATORE
          </span>
          <h2 className="closing-cta-heading">
            Clear Documentation. Confident Registration.
          </h2>
          <p className="closing-cta-sub">
            Call {BRAND.phoneDisplay} or send us a message on WhatsApp to get started.
          </p>
        </div>

        <div className="closing-cta-actions">
          <a href={BRAND.phoneHref} className="btn btn-ink">
            <Phone size={17} strokeWidth={1.8} />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} strokeWidth={1.8} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
