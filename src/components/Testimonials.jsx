/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React from 'react';

export default function Testimonials() {
  return (
    <section id="proof" className="theme-light border-b" style={proofSectionStyles}>
      <div className="container" style={contentWrapperStyles}>
        {/* Section Header */}
        <div style={headerStyles}>
          <h2 className="section-title" style={headingStyles}>
            PROOFS & DELIVERED METRICS.
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid" style={gridStyles}>
          {/* Quote 1 */}
          <div className="testimonial-card" style={cardStyles}>
            <div style={badgeWrapperStyles}>
              <span className="meta-tag" style={quoteBadgeStyles}>STHEER UK</span>
            </div>
            
            <p style={quoteTextStyles}>
              “Converge Digitals transformed our corporate platform. Their engineering depth and design standard completely revitalized our B2B pipeline, resulting in a core performance footprint we are proud of.”
            </p>
            
            <div style={authorRowStyles} className="border-t">
              <div style={authorMetaStyles}>
                <span style={authorNameStyles}>Technical Director</span>
                <span style={authorTitleStyles}>Systems Consulting Company</span>
              </div>
              <div style={badgeValueStyles}>99.9% VITALS</div>
            </div>
          </div>

          {/* Quote 2 */}
          <div className="testimonial-card" style={cardStyles}>
            <div style={badgeWrapperStyles}>
              <span className="meta-tag" style={quoteBadgeStyles}>MAHESH MASALA</span>
            </div>
            
            <p style={quoteTextStyles}>
              “The catalog structure and dynamic SEO implementations designed by Converge Digitals significantly reduced transaction friction for our wholesale customers, scaling order collection leads within 90 days.”
            </p>
            
            <div style={authorRowStyles} className="border-t">
              <div style={authorMetaStyles}>
                <span style={authorNameStyles}>Founding Partner</span>
                <span style={authorTitleStyles}>Spices Manufacturing Business</span>
              </div>
              <div style={badgeValueStyles}>+42% LEADS</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          width: 100%;
        }
        @media (max-width: 991px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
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
  paddingBottom: '6rem'
};

const contentWrapperStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4rem'
};

const headerStyles = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
};

const badgeContainerStyles = {
  marginBottom: '1rem'
};

const badgeStyles = {
  color: 'var(--color-text-secondary)'
};

const headingStyles = {
  color: 'var(--color-text-primary)',
  textTransform: 'uppercase'
};

const gridStyles = {
  width: '100%'
};

const cardStyles = {
  backgroundColor: 'rgba(15, 15, 15, 0.01)',
  border: '1px solid var(--color-border)',
  padding: '2.5rem',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '2px',
  transition: 'var(--transition-smooth)'
};

const badgeWrapperStyles = {
  marginBottom: '1.75rem'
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

const quoteTextStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.25rem',
  fontWeight: '400',
  lineHeight: '1.6',
  color: 'var(--color-text-primary)',
  marginBottom: '2.5rem'
};

const authorRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingTop: '1.25rem',
  borderColor: 'var(--color-border)',
  marginTop: 'auto',
  width: '100%'
};

const authorMetaStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2px'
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

const badgeValueStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.65rem',
  fontWeight: '800',
  letterSpacing: '0.04em',
  color: 'var(--color-text-primary)',
  backgroundColor: 'rgba(15, 15, 15, 0.03)',
  border: '1px solid var(--color-border)',
  padding: '4px 10px',
  borderRadius: '2px'
};
