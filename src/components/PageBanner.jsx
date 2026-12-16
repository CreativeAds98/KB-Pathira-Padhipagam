import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageBanner.css';

export default function PageBanner({ editionLabel, title, subtitle, parentLink }) {
  return (
    <section className="page-editorial-banner">
      <div className="container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          {parentLink && (
            <>
              <Link to={parentLink.path}>{parentLink.label}</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>

        {editionLabel && (
          <span className="typewriter-label page-banner-edition">{editionLabel}</span>
        )}
        <h1 className="page-banner-title editorial-heading">{title}</h1>
        <hr className="rule-gold-double" style={{ maxWidth: '180px' }} />
        {subtitle && <p className="page-banner-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
