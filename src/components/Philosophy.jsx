/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React from 'react';

export default function Philosophy() {
  return (
    <section id="philosophy" style={sectionStyles} className="border-b">
      <div className="container">
        <div className="philosophy-grid" style={gridStyles}>
          
          {/* Left Column */}
          <div className="philosophy-title-col" style={titleColStyles}>
            <span className="meta-tag" style={metaTagStyles}>[ 03 / PHILOSOPHY ]</span>
            <h2 className="section-title" style={titleStyles}>
              Crafting Digital Integrity.<br />
              Rejecting the Slop.
            </h2>
          </div>

          {/* Right Column */}
          <div className="philosophy-body-col" style={bodyColStyles}>
            <p style={paragraphPrimaryStyles}>
              We see digital as more than visuals — it’s a system of interactive experiences that drive clarity, performance, and measurable impact.
            </p>
            <p style={paragraphStyles}>
              We deliberately reject generic visual templates, the standard violet-glow cards, and the copy-paste "AI-generated" aesthetic. In everything we ship, we advocate for clean lines, customized engineering, and visuals that carry intent.
            </p>
            <p style={paragraphStyles}>
              For us, frontend craftsmanship isn't just about beautiful layouts. It is defined by fluid animations, highly responsive mobile architectures, semantic code structure, and rapid initial loading speeds. Your portfolio is your handshake — we build it to be unforgettable.
            </p>
          </div>

        </div>
      </div>

      {/* Responsive layout styles */}
      <style>{`
        @media (max-width: 991px) {
          .philosophy-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .philosophy-title-col {
            padding-right: 0 !important;
          }
          .philosophy-body-col {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

/* Styles */
const sectionStyles = {
  paddingTop: '8rem',
  paddingBottom: '8rem',
  backgroundColor: 'var(--color-bg)'
};

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '4rem',
  width: '100%'
};

const titleColStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  paddingRight: '2rem'
};

const metaTagStyles = {
  color: 'var(--color-text-secondary)'
};

const titleStyles = {
  textTransform: 'uppercase',
  marginTop: '0.5rem',
  lineHeight: '1.1'
};

const bodyColStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.75rem',
  maxWidth: '560px',
  justifyContent: 'center'
};

const paragraphPrimaryStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.45rem',
  lineHeight: '1.4',
  color: 'var(--color-text-primary)',
  fontWeight: '400'
};

const paragraphStyles = {
  fontSize: '1rem',
  lineHeight: '1.7',
  color: 'var(--color-text-secondary)',
  fontWeight: '300'
};
