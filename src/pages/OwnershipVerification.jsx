import ServiceDetailLayout from './ServiceDetailLayout';
import vintageDeedsImg from '../assets/documents/vintage-deeds.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function OwnershipVerification() {
  const d = SERVICE_DETAILS.ownershipVerification;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Ownership Confirmation & Document Examination"
      seoDescription="Confirm rightful property ownership and examine supporting deeds for accuracy, completeness and legal compliance in Coimbatore."
      headline={d.headline}
      intro={d.intro}
      image={vintageDeedsImg}
      imageAlt="Vintage property deeds and legal examination files"
      imageCaption="Careful examination of ownership chain and supporting documents"
      currentPath="/services/ownership-verification"
    />
  );
}
