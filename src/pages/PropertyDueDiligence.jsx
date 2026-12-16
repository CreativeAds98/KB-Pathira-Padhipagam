import ServiceDetailLayout from './ServiceDetailLayout';
import heritageHomeImg from '../assets/property/heritage-home.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function PropertyDueDiligence() {
  const d = SERVICE_DETAILS.dueDiligence;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Property Due Diligence & Legal Verification"
      seoDescription="Property due diligence and legal verification in Coimbatore: Title verification, Encumbrance Certificate, dispute screening and DTCP approval checks."
      headline={d.headline}
      intro={d.intro}
      image={heritageHomeImg}
      imageAlt="Heritage residential property in Coimbatore"
      imageCaption="Comprehensive title, encumbrance and DTCP verification before you register"
      checklistTitle={d.checklistTitle}
      items={d.items}
      whyItMatters={d.whyItMatters}
      ctaText={d.cta}
      currentPath="/services/property-due-diligence"
    />
  );
}
