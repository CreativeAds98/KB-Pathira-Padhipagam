import ServiceDetailLayout from './ServiceDetailLayout';
import documentArchiveImg from '../assets/documents/document-archive.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function DocumentPreservation() {
  const d = SERVICE_DETAILS.documentPreservation;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Document Preservation"
      seoDescription="Neatly indexed and bound property documents preserving your complete ownership history for future generations in Coimbatore."
      headline={d.headline}
      intro={d.intro}
      image={documentArchiveImg}
      imageAlt="Archival shelves of neatly bound property record volumes"
      imageCaption="Neatly indexed and bound archival record preservation"
      currentPath="/services/document-preservation"
    />
  );
}
