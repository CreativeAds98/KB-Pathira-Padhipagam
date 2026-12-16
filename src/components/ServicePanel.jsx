import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Scale,
  ScrollText,
  Calculator,
  ArrowRight,
} from 'lucide-react';
import './ServicePanel.css';

const ICON_MAP = {
  ShieldCheck,
  FileSearch: Scale,
  ScrollText,
  Calculator,
};

export default function ServicePanel({ service }) {
  const IconComponent = ICON_MAP[service.icon] || Scale;

  return (
    <Link to={service.path} className="service-editorial-panel">
      <div className="service-panel-icon-circle">
        <IconComponent size={22} strokeWidth={1.65} />
      </div>

      <h3 className="service-panel-title">{service.title}</h3>
      <p className="service-panel-desc">{service.description}</p>

      <span className="service-panel-link">
        Details <ArrowRight size={13} className="arrow-icon" />
      </span>
    </Link>
  );
}
