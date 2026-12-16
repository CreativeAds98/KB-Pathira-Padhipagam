import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { TESTIMONIALS_CONTENT } from '../data/siteContent';
import './TestimonialSlider.css';

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = TESTIMONIALS_CONTENT.slots;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const current = slides[activeIndex];

  return (
    <div className="testimonial-editorial-wrap archival-frame">
      <div className="testimonial-quote-mark" aria-hidden="true">
        &ldquo;
      </div>

      <div className="testimonial-body">
        <span className="typewriter-label testimonial-status-tag">
          CLIENT VERIFICATION PENDING • PLACEHOLDER RECORD 0{activeIndex + 1}
        </span>

        <blockquote className="testimonial-quote">
          {current.quote}
        </blockquote>

        <div className="testimonial-meta">
          <div className="testimonial-author-block">
            <strong className="testimonial-author">{current.author}</strong>
            <span className="testimonial-location">
              <MapPin size={14} /> {current.location}
            </span>
          </div>

          <div className="testimonial-controls">
            <button
              type="button"
              onClick={handlePrev}
              className="slider-arrow-btn"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="typewriter-label slider-counter">
              0{activeIndex + 1} / 0{slides.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="slider-arrow-btn"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="testimonial-client-note">
          <p>
            <strong>Note:</strong> {TESTIMONIALS_CONTENT.placeholderNote}{' '}
            <em>Suggested prompt: {TESTIMONIALS_CONTENT.suggestedPrompt}</em>
          </p>
        </div>
      </div>
    </div>
  );
}
