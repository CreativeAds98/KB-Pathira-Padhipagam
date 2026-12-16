import { CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import FAQAccordion from '../components/FAQAccordion';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import { FAQ_ITEMS, HOW_IT_WORKS, SEO_META } from '../data/siteContent';

export default function Resources() {
  return (
    <div>
      <SeoHead
        title={SEO_META.resources.title}
        description={SEO_META.resources.description}
      />

      <PageBanner
        editionLabel="RESOURCES &amp; FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers are general guidance and should be reviewed for your specific document type."
      />

      <section className="section-paper">
        <div className="container">
          <SectionTitle
            editionLabel="10 ESSENTIAL QUESTIONS"
            title="Property Registration &amp; Verification Guidance"
            align="center"
          />
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="section-cream">
        <div className="container">
          <div className="archival-frame" style={{ maxWidth: '780px', margin: '0 auto' }}>
            <span className="typewriter-label" style={{ color: 'var(--color-deep-gold)' }}>
              USEFUL DOCUMENT GUIDANCE
            </span>
            <h2 style={{ marginTop: '0.4rem', fontSize: '1.85rem' }}>
              {HOW_IT_WORKS.checklistHeading}
            </h2>
            <hr className="rule-gold-double" />
            <ul className="checklist-items">
              {HOW_IT_WORKS.checklist.map((item) => (
                <li key={item}>
                  <CheckCircle size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="checklist-verify-note">{HOW_IT_WORKS.checklistNote}</p>
          </div>
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
