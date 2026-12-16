import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import consultationImg from '../assets/documents/consultation.jpg';
import { NAV_SERVICES, SERVICES_OVERVIEW, SEO_META } from '../data/siteContent';

export default function Services() {
  return (
    <div>
      <SeoHead
        title={SEO_META.services.title}
        description={SEO_META.services.description}
      />

      <PageBanner
        editionLabel="SERVICES DIRECTORY"
        title={SERVICES_OVERVIEW.heading}
        subtitle={SERVICES_OVERVIEW.intro}
      />

      {/* Overview Split */}
      <section className="section-paper">
        <div className="container">
          <div className="services-overview-split">
            <div className="sepia-photo-frame">
              <img
                src={consultationImg}
                alt="Property documentation review in Coimbatore"
                loading="lazy"
              />
              <div className="sepia-photo-caption">
                End-to-end verification, drafting and registration assistance
              </div>
            </div>

            <div className="services-ledger-panel archival-frame">
              <span className="typewriter-label" style={{ marginBottom: '1rem' }}>
                OVERVIEW TABLE • WHAT WE COVER
              </span>
              <div className="services-ledger-list">
                {SERVICES_OVERVIEW.table.map((row) => (
                  <Link key={row.service} to={row.path} className="services-ledger-row">
                    <div>
                      <strong className="ledger-service-name">{row.service}</strong>
                      <p className="ledger-service-covers">{row.covers}</p>
                    </div>
                    <ArrowRight size={17} className="arrow-icon ledger-arrow" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 7 Individual Service Pages */}
      <section className="section-cream">
        <div className="container">
          <SectionTitle
            editionLabel="DETAILED SERVICE GUIDES"
            title="Explore Each Service"
            align="center"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))',
              gap: '1.35rem',
            }}
          >
            {NAV_SERVICES.map((srv, idx) => (
              <Link key={srv.path} to={srv.path} className="service-editorial-panel">
                <div className="service-panel-top">
                  <div className="icon-frame">
                    <FileText size={19} strokeWidth={1.65} />
                  </div>
                  <span className="typewriter-label service-panel-num">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="service-panel-title">{srv.title}</h3>
                <div className="service-panel-footer" style={{ marginTop: 'auto' }}>
                  <span className="service-panel-link">
                    View Service Page <ArrowRight size={15} className="arrow-icon" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
