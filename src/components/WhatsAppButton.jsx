import { Phone, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <>
      {/* Desktop subtle floating WhatsApp button */}
      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-desktop"
        aria-label="Chat on WhatsApp with KB Pathira Padhipagam"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={1.8} />
        <span>WhatsApp</span>
      </a>

      {/* Mobile sticky Call Now & WhatsApp dual bar */}
      <div className="mobile-sticky-bar" role="region" aria-label="Quick Contact Actions">
        <a href={BRAND.phoneHref} className="mobile-sticky-btn mobile-sticky-call">
          <Phone size={17} strokeWidth={1.8} />
          <span>Call Now</span>
        </a>
        <a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-sticky-btn mobile-sticky-wa"
        >
          <MessageCircle size={17} strokeWidth={1.8} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
