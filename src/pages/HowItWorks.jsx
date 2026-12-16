import { CheckCircle, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import { BRAND, HOW_IT_WORKS, SEO_META } from '../data/siteContent';

export default function HowItWorks() {
  return (
    <div>
      <SeoHead
        title={SEO_META.howItWorks.title}
        description={SEO_META.howItWorks.description}
      />

      <PageBanner
        editionLabel="OUR 8-STEP PROCESS"
        title="How It Works"
        subtitle={HOW_IT_WORKS.heading}
      />

      <section className="section-paper">
        <div className="container">
          <SectionTitle
            editionLabel="STEP-BY-STEP REGISTRATION"
            title={HOW_IT_WORKS.heading}
          />

          <div className="how-it-works-layout">
            <div className="eight-steps-grid">
              {HOW_IT_WORKS.steps.map((s) => (
                <div key={s.number} className="step-ledger-card">
                  <div className="step-num-badge">{s.number}</div>
                  <div>
                    <h3 className="step-ledger-title">{s.title}</h3>
                    <p className="step-ledger-detail">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="archival-frame checklist-side-panel">
              <span className="typewriter-label" style={{ color: 'var(--color-deep-gold)' }}>
                PREPARATION CHECKLIST
              </span>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.55rem' }}>
                {HOW_IT_WORKS.checklistHeading}
              </h3>
              <hr className="rule-gold-double" />
              <ul className="checklist-items">
                {HOW_IT_WORKS.checklist.map((item) => (
                  <li key={item}>
                    <CheckCircle size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="checklist-verify-note">{HOW_IT_WORKS.checklistNote}</p>
              <div style={{ marginTop: '1.5rem' }}>
                <a href={BRAND.phoneHref} className="btn btn-gold" style={{ width: '100%' }}>
                  <Phone size={15} />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
