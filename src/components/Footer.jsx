import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, AtSign } from 'lucide-react';
import kbLogo from '../assets/logo/kb-logo.png';
import { BRAND, FOOTER_CONTENT } from '../data/siteContent';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-gold-trim" aria-hidden="true" />

      <div className="container footer-main">
        <div className="footer-grid">
          {/* Column 1: Brand Crest & Contact */}
          <div className="footer-brand-col">
            <div className="footer-logo-plate">
              <img
                src={kbLogo}
                alt="KB Pathira Padhipagam — Registrations Done Right"
                className="footer-logo-img"
              />
            </div>
            <p className="footer-tagline">{BRAND.tagline}</p>
            <div className="footer-contact-list">
              <a href={BRAND.phoneHref} className="footer-contact-item">
                <Phone size={15} />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Support</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={15} />
                <span>{BRAND.location}</span>
              </div>
              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item"
              >
                <AtSign size={15} />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links-col">
            <span className="typewriter-label footer-col-label">NAVIGATION</span>
            <ul className="footer-link-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/resources">FAQ</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <a href="#footer-privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="#footer-disclaimer">Disclaimer</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Disclaimer & Privacy */}
          <div className="footer-legal-col">
            <div id="footer-disclaimer" className="footer-legal-block">
              <span className="typewriter-label footer-col-label">DISCLAIMER</span>
              <p>{FOOTER_CONTENT.disclaimer}</p>
            </div>
            <div id="footer-privacy" className="footer-legal-block">
              <span className="typewriter-label footer-col-label">PRIVACY STATEMENT</span>
              <p>{FOOTER_CONTENT.privacy}</p>
            </div>
          </div>
        </div>

        <hr className="footer-rule" />

        <div className="footer-bottom">
          <p className="footer-bottom-tagline">{FOOTER_CONTENT.tagline}</p>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved. {BRAND.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
