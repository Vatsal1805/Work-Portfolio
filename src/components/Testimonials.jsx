/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonies = [
  {
    id: "stheer-uk",
    client: "AETHER SYSTEMS",
    quote: "“Converge Digitals transformed our corporate platform. Their engineering depth and design standard completely revitalized our B2B pipeline, resulting in a core performance footprint we are proud of.”",
    role: "Technical Director",
    company: "Systems Consulting Company",
    metric: "99.9% VITALS",
    stat: "99.9%"
  },
  {
    id: "mahesh-masala",
    client: "MAHESH MASALA",
    quote: "“The catalog structure and dynamic SEO implementations designed by Converge Digitals significantly reduced transaction friction for our wholesale customers, scaling order collection leads within 90 days.”",
    role: "Founding Partner",
    company: "Spices Manufacturing Business",
    metric: "+42% LEADS",
    stat: "+42%"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonies.length) % testimonies.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonies.length);
  };

  const active = testimonies[activeIndex];

  // Animation variants for sliding quotes
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0
    })
  };

  return (
    <section id="proof" className="theme-light border-b" style={proofSectionStyles}>
      <div className="container" style={contentWrapperStyles}>
        
        {/* Main Grid: Info on left, Slider on right */}
        <div className="testimonials-split-grid">
          
          {/* Left Column: Heading & Controls */}
          <div className="testimonials-left-col" style={leftColStyles}>
            <div>
              <span className="meta-tag" style={badgeStyles}>[ 04 // OUTCOME METRICS ]</span>
              <h2 className="section-title" style={headingStyles}>
                PROOFS & DELIVERED METRICS.
              </h2>
            </div>

            {/* Slider Navigation controls */}
            <div className="testimonial-controls" style={controlsRowStyles}>
              <button 
                onClick={handlePrev} 
                style={arrowBtnStyles} 
                className="testimonial-nav-btn"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={16} />
              </button>
              <div style={counterStyles}>
                <span style={activeCounterStyles}>0{activeIndex + 1}</span>
                <span style={counterSeparatorStyles}>/</span>
                <span style={totalCounterStyles}>0{testimonies.length}</span>
              </div>
              <button 
                onClick={handleNext} 
                style={arrowBtnStyles} 
                className="testimonial-nav-btn"
                aria-label="Next testimonial"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Sliding Card Display */}
          <div className="testimonials-right-col" style={rightColStyles}>
            <div style={sliderContainerStyles}>
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  style={cardStyles}
                >
                  <div style={cardTopRowStyles}>
                    <span className="meta-tag" style={quoteBadgeStyles}>{active.client}</span>
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1, type: 'spring' }}
                      style={badgeValueStyles}
                    >
                      {active.metric}
                    </motion.div>
                  </div>
                  
                  <blockquote style={quoteTextStyles}>
                    {active.quote}
                  </blockquote>
                  
                  <div style={authorRowStyles} className="border-t">
                    <div style={authorMetaStyles}>
                      <span style={authorNameStyles}>{active.role}</span>
                      <span style={authorTitleStyles}>{active.company}</span>
                    </div>
                    {/* Big Decorative Display Stat */}
                    <div style={hugeStatStyles}>
                      {active.stat}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .testimonials-split-grid {
          display: grid;
          grid-template-columns: 1fr 1.8fr;
          gap: 4rem;
          width: 100%;
          align-items: center;
        }
        .testimonial-nav-btn {
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-primary);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .testimonial-nav-btn:hover {
          background: var(--color-text-primary) !important;
          color: var(--color-bg) !important;
          border-color: var(--color-text-primary) !important;
          transform: scale(1.05);
        }
        .testimonial-nav-btn:active {
          transform: scale(0.95);
        }
        @media (max-width: 991px) {
          .testimonials-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .testimonials-left-col {
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 576px) {
          .testimonials-left-col {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}

const proofSectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  paddingTop: '6rem',
  paddingBottom: '6rem',
  overflow: 'hidden'
};

const contentWrapperStyles = {
  width: '100%'
};

const leftColStyles = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  height: '100%',
  gap: '3rem'
};

const badgeStyles = {
  color: 'var(--color-text-secondary)',
  display: 'inline-block',
  marginBottom: '0.75rem'
};

const headingStyles = {
  color: 'var(--color-text-primary)',
  textTransform: 'uppercase',
  lineHeight: '1.1',
  margin: 0
};

const controlsRowStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.25rem'
};

const arrowBtnStyles = {
  width: '42px',
  height: '42px',
  borderRadius: '2px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  padding: 0,
  outline: 'none'
};

const counterStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '700',
  letterSpacing: '0.05em'
};

const activeCounterStyles = {
  color: 'var(--color-accent)'
};

const totalCounterStyles = {
  color: 'var(--color-text-secondary)'
};

const counterSeparatorStyles = {
  color: 'var(--color-border)'
};

const rightColStyles = {
  width: '100%'
};

const sliderContainerStyles = {
  position: 'relative',
  width: '100%',
  minHeight: '340px',
  display: 'flex',
  alignItems: 'center'
};

const cardStyles = {
  width: '100%',
  backgroundColor: 'rgba(15, 15, 15, 0.01)',
  border: '1px solid var(--color-border)',
  padding: '2.5rem',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '2px',
  boxSizing: 'border-box'
};

const cardTopRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  width: '100%'
};

const quoteBadgeStyles = {
  fontSize: '0.625rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  color: 'var(--color-accent)',
  backgroundColor: 'rgba(255, 46, 0, 0.05)',
  border: '1px solid rgba(255, 46, 0, 0.1)',
  padding: '3px 8px',
  borderRadius: '2px'
};

const badgeValueStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  color: 'var(--color-text-primary)',
  backgroundColor: 'rgba(15, 15, 15, 0.03)',
  border: '1px solid var(--color-border)',
  padding: '4px 10px',
  borderRadius: '2px'
};

const quoteTextStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.25rem',
  fontWeight: '400',
  lineHeight: '1.6',
  color: 'var(--color-text-primary)',
  margin: '0 0 2.5rem 0'
};

const authorRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  paddingTop: '1.5rem',
  borderColor: 'var(--color-border)',
  marginTop: 'auto',
  width: '100%'
};

const authorMetaStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px'
};

const authorNameStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '700',
  color: 'var(--color-text-primary)',
  textTransform: 'uppercase'
};

const authorTitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.675rem',
  color: 'var(--color-text-secondary)'
};

const hugeStatStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '2.5rem',
  fontWeight: '800',
  lineHeight: '1',
  letterSpacing: '-0.02em',
  color: 'rgba(255, 46, 0, 0.15)', // Muted large accent stat stamp
  userSelect: 'none'
};
