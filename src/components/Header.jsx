import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, ChevronDown, Menu, X } from 'lucide-react';
import kbLogo from '../assets/logo/kb-logo.png';
import { BRAND, NAV_SERVICES } from '../data/siteContent';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      {/* Newspaper Edition Top Strip */}
      <div className="masthead-edition-bar">
        <div className="container masthead-edition-inner">
          <span className="typewriter-label">CLEAR DOCUMENTATION</span>
          <span className="edition-divider" aria-hidden="true">◆</span>
          <span className="typewriter-label">VERIFIED OWNERSHIP</span>
          <span className="edition-divider hide-sm" aria-hidden="true">◆</span>
          <span className="typewriter-label hide-sm">CONFIDENT REGISTRATION</span>
        </div>
      </div>

      {/* Main Masthead Navigation */}
      <div className="masthead-main">
        <div className="container masthead-inner">
          {/* Left: Original Logo */}
          <Link to="/" className="masthead-logo" aria-label="KB Pathira Padhipagam Home">
            <img
              src={kbLogo}
              alt="KB Pathira Padhipagam — Registrations Done Right"
              className="masthead-logo-img"
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="masthead-nav" aria-label="Primary Navigation">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About Us
            </NavLink>

            <div
              className="nav-dropdown-wrapper"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="nav-dropdown-trigger-group">
                <NavLink to="/services" className="nav-link">
                  Services
                </NavLink>
                <button
                  type="button"
                  className="dropdown-toggle-btn"
                  aria-expanded={dropdownOpen}
                  aria-label="Toggle Services Menu"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <ChevronDown
                    size={15}
                    className={`chevron-icon ${dropdownOpen ? 'rotated' : ''}`}
                  />
                </button>
              </div>

              <div className={`nav-dropdown-menu ${dropdownOpen ? 'open' : ''}`}>
                <div className="dropdown-header-label">
                  <span className="typewriter-label">DOCUMENTATION &amp; VERIFICATION</span>
                </div>
                <Link to="/services" className="dropdown-item dropdown-overview-link">
                  All Services Overview
                </Link>
                <hr className="rule-thin" />
                {NAV_SERVICES.map((srv) => (
                  <NavLink key={srv.path} to={srv.path} className="dropdown-item">
                    {srv.title}
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink to="/how-it-works" className="nav-link">
              How It Works
            </NavLink>
            <NavLink to="/why-choose-kb" className="nav-link">
              Why Choose KB
            </NavLink>
            <NavLink to="/resources" className="nav-link">
              Resources / FAQ
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>

          {/* Right: Call Now CTA + Mobile Hamburger */}
          <div className="masthead-actions">
            <a href={BRAND.phoneHref} className="btn btn-gold header-call-btn">
              <Phone size={15} strokeWidth={1.8} />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Double-line newspaper rule */}
      <hr className="rule-double" />

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-nav-list" aria-label="Mobile Navigation">
          <NavLink to="/" end className="mobile-nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="mobile-nav-link">
            About Us
          </NavLink>

          <div className="mobile-services-group">
            <div className="mobile-services-header">
              <NavLink to="/services" className="mobile-nav-link">
                Services
              </NavLink>
              <button
                type="button"
                className="mobile-expand-btn"
                aria-expanded={mobileServicesOpen}
                aria-label="Expand Services"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                <ChevronDown
                  size={18}
                  className={`chevron-icon ${mobileServicesOpen ? 'rotated' : ''}`}
                />
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="mobile-sublinks">
                {NAV_SERVICES.map((srv) => (
                  <NavLink key={srv.path} to={srv.path} className="mobile-sublink">
                    {srv.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/how-it-works" className="mobile-nav-link">
            How It Works
          </NavLink>
          <NavLink to="/why-choose-kb" className="mobile-nav-link">
            Why Choose KB
          </NavLink>
          <NavLink to="/resources" className="mobile-nav-link">
            Resources / FAQ
          </NavLink>
          <NavLink to="/contact" className="mobile-nav-link">
            Contact
          </NavLink>

          <div className="mobile-drawer-cta">
            <a href={BRAND.phoneHref} className="btn btn-gold" style={{ width: '100%' }}>
              <Phone size={16} />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
