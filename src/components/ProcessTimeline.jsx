import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import './ProcessTimeline.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProcessTimeline({ steps }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const stepEls = gsap.utils.toArray('.process-preview-step', containerRef.current);
      const arrowEls = gsap.utils.toArray('.process-connector', containerRef.current);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      stepEls.forEach((stepEl, idx) => {
        tl.from(stepEl, {
          opacity: 0,
          y: 18,
          scale: 0.9,
          duration: 0.45,
          ease: 'back.out(1.4)',
        });

        if (arrowEls[idx]) {
          tl.from(
            arrowEls[idx],
            {
              opacity: 0,
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.32,
              ease: 'power2.out',
            },
            '-=0.12'
          );
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="process-ribbon-panel">
      <div className="process-preview-grid">
        {steps.map((item, idx) => (
          <div key={item.step} className="process-preview-step">
            <div className="process-step-marker-row">
              <div className="process-gold-circle">
                <span>{Number(item.step)}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className="process-connector" aria-hidden="true">
                  <span className="process-connector-line" />
                  <ArrowRight size={15} className="process-connector-arrow" />
                </div>
              )}
            </div>
            <h3 className="process-step-title">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
