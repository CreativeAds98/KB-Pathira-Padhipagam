import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import vintageDeedsImg from '../assets/documents/vintage-deeds.jpg';
import southIndianHeritageImg from '../assets/architecture/south-indian-heritage.jpg';
import { ABOUT_CONTENT, SEO_META } from '../data/siteContent';

export default function About() {
  return (
    <div>
      <SeoHead title={SEO_META.about.title} description={SEO_META.about.description} />

      <PageBanner
        editionLabel="ABOUT THE INSTITUTION"
        title={ABOUT_CONTENT.heading}
        subtitle="A trusted one-stop destination in Coimbatore for property verification, agreement drafting and complete registration support."
      />

      {/* Our Story */}
      <section className="section-paper">
        <div className="container">
          <div className="highlight-split">
            <div>
              <SectionTitle editionLabel="01 • OUR STORY" title="Every Document Tells a Story" />
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>{ABOUT_CONTENT.story}</p>

              <div className="archival-frame" style={{ marginTop: '2rem' }}>
                <span className="typewriter-label" style={{ color: 'var(--color-deep-gold)' }}>
                  02 • OUR MISSION
                </span>
                <blockquote
                  style={{
                    margin: '0.6rem 0 0',
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.55rem',
                    color: 'var(--color-dark-sepia)',
                  }}
                >
                  &ldquo;{ABOUT_CONTENT.mission}&rdquo;
                </blockquote>
              </div>
            </div>

            <div className="sepia-photo-frame">
              <img
                src={vintageDeedsImg}
                alt="Neatly stacked antique property deeds and bound records"
                loading="lazy"
              />
              <div className="sepia-photo-caption">
                Preserving property records with clarity and care in Coimbatore
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe & By the Numbers */}
      <section className="section-cream">
        <div className="container">
          <div className="intro-core-grid">
            <div className="col-divider-right" style={{ paddingRight: '2rem' }}>
              <SectionTitle editionLabel="03 • PRINCIPLES" title="What We Believe" />
              <ul className="beliefs-list">
                {ABOUT_CONTENT.beliefs.map((b) => (
                  <li key={b.title}>
                    <strong>{b.title}</strong> {b.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionTitle editionLabel="04 • AT A GLANCE" title="By the Numbers" />
              <div className="numbers-editorial-grid">
                {ABOUT_CONTENT.numbers.map((num) => (
                  <div key={num.value} className="number-box">
                    <strong className="number-value">{num.value}</strong>
                    <span className="number-label">{num.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Credentials Placeholders */}
      <section className="section-paper">
        <div className="container">
          <div className="highlight-split highlight-split-reverse">
            <div>
              <SectionTitle
                editionLabel="05 • PEOPLE &amp; CREDENTIALS"
                title="Our Team &amp; Credentials"
              />
              <div className="about-placeholder-panel" style={{ padding: '1.5rem' }}>
                <h4>Our Team</h4>
                <p>{ABOUT_CONTENT.teamNote}</p>
              </div>
              <div className="about-placeholder-panel" style={{ padding: '1.5rem' }}>
                <h4>Our Credentials</h4>
                <p>{ABOUT_CONTENT.credentialsNote}</p>
              </div>
            </div>

            <div className="sepia-photo-frame">
              <img
                src={southIndianHeritageImg}
                alt="Traditional South Indian heritage architecture in Coimbatore"
                loading="lazy"
              />
              <div className="sepia-photo-caption">
                Serving Coimbatore families, investors and businesses
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
