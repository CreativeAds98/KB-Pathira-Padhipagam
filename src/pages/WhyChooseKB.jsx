import { CheckCircle, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import TestimonialSlider from '../components/TestimonialSlider';
import ClosingCTABand from '../components/ClosingCTABand';
import SeoHead from '../components/SeoHead';
import southIndianHeritageImg from '../assets/architecture/south-indian-heritage.jpg';
import { BRAND, WHY_CHOOSE_KB, SEO_META } from '../data/siteContent';

export default function WhyChooseKB() {
  return (
    <div>
      <SeoHead
        title={SEO_META.whyChoose.title}
        description={SEO_META.whyChoose.description}
      />

      <PageBanner
        editionLabel="THE KB DIFFERENCE"
        title="Why Choose KB Pathira Padhipagam"
        subtitle={WHY_CHOOSE_KB.heading}
      />

      <section className="section-paper">
        <div className="container">
          <div className="why-choose-grid">
            <div>
              <SectionTitle
                editionLabel="SEVEN PILLARS OF TRUST"
                title={WHY_CHOOSE_KB.heading}
              />

              <ul className="why-benefits-list">
                {WHY_CHOOSE_KB.benefits.map((b) => (
                  <li key={b.title}>
                    <CheckCircle size={18} className="benefit-icon" />
                    <span>
                      <strong>{b.title}</strong> {b.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="why-closing-banner">
                <p>{WHY_CHOOSE_KB.closingLine}</p>
                <a href={BRAND.phoneHref} className="btn btn-gold">
                  <Phone size={15} />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="sepia-photo-frame">
              <img
                src={southIndianHeritageImg}
                alt="Traditional South Indian heritage architecture in Coimbatore"
                loading="lazy"
              />
              <div className="sepia-photo-caption">
                Trusted by individuals, families and businesses in Coimbatore
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-cream">
        <div className="container">
          <SectionTitle
            editionLabel="CLIENT EXPERIENCES"
            title="Testimonials &amp; Trust"
            align="center"
          />
          <TestimonialSlider />
        </div>
      </section>

      <ClosingCTABand />
    </div>
  );
}
