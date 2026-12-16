import ServiceDetailLayout from './ServiceDetailLayout';
import southIndianHeritageImg from '../assets/architecture/south-indian-heritage.jpg';
import { SERVICE_DETAILS } from '../data/siteContent';

export default function RegistrationSupport() {
  const d = SERVICE_DETAILS.registrationSupport;
  return (
    <ServiceDetailLayout
      title={d.title}
      seoTitle="KB Pathira Padhipagam | Complete Registration Support"
      seoDescription="End-to-end property registration support in Coimbatore from document preparation and appointment coordination to completion."
      headline={d.headline}
      intro={d.intro}
      image={southIndianHeritageImg}
      imageAlt="Heritage South Indian architecture in Coimbatore"
      imageCaption="Coordinated support through appointment, witnesses and registration"
      currentPath="/services/registration-support"
    />
  );
}
