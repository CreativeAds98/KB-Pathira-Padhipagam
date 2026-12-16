import ServiceDetailLayout from './ServiceDetailLayout';
import consultationImg from '../assets/documents/consultation.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function StampDuty() {
  const d = SERVICE_DETAILS.stampDuty;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Stamp Duty & Registration Charges Guidance"
      seoDescription="Accurate guidance on Tamil Nadu stamp duty and registration charges in Coimbatore to avoid valuation errors."
      headline={d.headline}
      intro={d.intro}
      image={consultationImg}
      imageAlt="Consultation on property valuation and stamp duty"
      imageCaption="Transparent guidance on valuation, stamp duty and registration fees"
      rateNote={d.rateNote}
      currentPath="/services/stamp-duty-guidance"
    />
  );
}
