import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';
import { NAV_SERVICES } from '../data/siteContent';
import './ContactForm.css';

const INITIAL_STATE = {
  name: '',
  phone: '',
  service: '',
  propertyLocation: '',
  preferredCallTime: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^(\+?\d{10,13})$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (!form.propertyLocation.trim()) {
      nextErrors.propertyLocation = 'Please enter the property area or location.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello KB Pathira Padhipagam,',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service Needed: ${form.service}`,
      `Property Location: ${form.propertyLocation.trim()}`,
      form.preferredCallTime ? `Preferred Call Time: ${form.preferredCallTime}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/917397756077?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please complete the highlighted fields before submitting.',
      });
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

    if (endpoint) {
      setSubmitting(true);
      setStatus({ type: 'idle', text: '' });
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setStatus({
          type: 'success',
          text: 'Thank you. Our team will call you shortly.',
        });
        setForm(INITIAL_STATE);
      } catch {
        setStatus({
          type: 'error',
          text: 'We could not send your enquiry right now. Please call +91 73977 56077 or send via WhatsApp below.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Real WhatsApp dispatch when no server endpoint is configured
    const waUrl = buildWhatsAppUrl();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setStatus({
      type: 'whatsapp',
      text: 'Your enquiry has been formatted for WhatsApp (+91 73977 56077). Please click Send in WhatsApp to deliver it to our team.',
    });
  };

  return (
    <form className="editorial-enquiry-form archival-frame" onSubmit={handleSubmit} noValidate>
      <div className="form-header-strip">
        <span className="typewriter-label">DOCUMENT REVIEW &amp; ENQUIRY DESK</span>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="enquiry-name">
            Name <span className="req-star">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-phone">
            Phone <span className="req-star">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="enquiry-service">
            Service needed <span className="req-star">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Select a documentation or registration service</option>
            {NAV_SERVICES.map((srv) => (
              <option key={srv.path} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="General Property Enquiry">General Property Enquiry</option>
          </select>
          {errors.service && <span className="field-error">{errors.service}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-location">
            Property location <span className="req-star">*</span>
          </label>
          <input
            id="enquiry-location"
            name="propertyLocation"
            type="text"
            placeholder="e.g., RS Puram, Peelamedu, Pollachi"
            value={form.propertyLocation}
            onChange={handleChange}
            aria-invalid={Boolean(errors.propertyLocation)}
          />
          {errors.propertyLocation && (
            <span className="field-error">{errors.propertyLocation}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-calltime">Preferred call time</label>
          <select
            id="enquiry-calltime"
            name="preferredCallTime"
            value={form.preferredCallTime}
            onChange={handleChange}
          >
            <option value="">Any convenient time</option>
            <option value="Morning (9:30 AM – 12:30 PM)">Morning (9:30 AM – 12:30 PM)</option>
            <option value="Afternoon (12:30 PM – 4:00 PM)">Afternoon (12:30 PM – 4:00 PM)</option>
            <option value="Evening (4:00 PM – 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
          </select>
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="enquiry-message">Short message</label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            placeholder="Briefly share your document type or requirement..."
            value={form.message}
            onChange={handleChange}
          />
        </div>
      </div>

      {status.type !== 'idle' && (
        <div className={`form-status-banner form-status-${status.type}`} role="status">
          {status.type === 'success' && <CheckCircle size={18} />}
          {status.type === 'whatsapp' && <MessageCircle size={18} />}
          {status.type === 'error' && <AlertCircle size={18} />}
          <span>{status.text}</span>
        </div>
      )}

      <div className="form-submit-row">
        <button type="submit" className="btn btn-gold" disabled={submitting}>
          <Send size={16} />
          <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}
