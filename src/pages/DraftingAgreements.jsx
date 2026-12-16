import ServiceDetailLayout from './ServiceDetailLayout';
import fountainPenImg from '../assets/documents/fountain-pen-signing.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function DraftingAgreements() {
  const d = SERVICE_DETAILS.draftingAgreements;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Drafting & Structuring Agreements"
      seoDescription="Professionally prepared sale deeds, gift deeds, settlement deeds, partition deeds, leases and power of attorney in Coimbatore."
      headline={d.headline}
      intro={d.intro}
      image={fountainPenImg}
      imageAlt="Gold-nib fountain pen on a cream legal agreement"
      imageCaption="Clear-language legal drafting with every clause explained"
      checklistTitle={d.listHeading}
      bulletDocs={d.documents}
      currentPath="/services/drafting-agreements"
    />
  );
}
