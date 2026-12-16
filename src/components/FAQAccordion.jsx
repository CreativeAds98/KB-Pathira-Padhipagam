import { useState } from 'react';
import { Plus } from 'lucide-react';
import './FAQAccordion.css';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const leftCol = items.slice(0, Math.ceil(items.length / 2));
  const rightCol = items.slice(Math.ceil(items.length / 2));

  const renderColumn = (colItems, offset) => (
    <div className="faq-column">
      {colItems.map((item, idx) => {
        const realIdx = idx + offset;
        const isOpen = openIndex === realIdx;
        return (
          <div
            key={item.q}
            className={`faq-doc-item ${isOpen ? 'is-open' : ''}`}
          >
            <button
              type="button"
              className="faq-question-btn"
              aria-expanded={isOpen}
              onClick={() => toggleItem(realIdx)}
            >
              <span className="faq-q-index">
                {String(realIdx + 1).padStart(2, '0')}
              </span>
              <span className="faq-q-text">{item.q}</span>
              <span className="faq-plus-icon" aria-hidden="true">
                <Plus size={18} strokeWidth={1.75} />
              </span>
            </button>

            <div className="faq-answer-panel">
              <div className="faq-answer-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="faq-two-col-grid">
      {renderColumn(leftCol, 0)}
      {renderColumn(rightCol, leftCol.length)}
    </div>
  );
}
