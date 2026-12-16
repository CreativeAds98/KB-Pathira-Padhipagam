import ServiceDetailLayout from './ServiceDetailLayout';
import landPlotImg from '../assets/property/land-plot.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function TechnicalVerification() {
  const d = SERVICE_DETAILS.technicalVerification;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Technical & Document Compliance Verification"
      seoDescription="Verify access road rights, survey boundaries, title continuity and mortgage status before property registration in Coimbatore."
      headline={d.headline}
      intro={d.intro}
      image={landPlotImg}
      imageAlt="Demarcated land plot and surveyor map"
      imageCaption="Access road, survey boundary and title continuity checks"
      checklistTitle="Before registration we verify"
      items={d.items}
      closingText={d.closing}
      currentPath="/services/technical-verification"
    />
  );
}
