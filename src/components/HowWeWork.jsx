/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React from 'react';

export default function HowWeWork() {
  return (
    <section id="process" className="theme-dark border-b" style={processSectionStyles}>
      <div className="container" style={contentWrapperStyles}>
        {/* Section Header */}
        <div style={headerStyles}>
          <h2 className="section-title" style={headingStyles}>
            OUR WORKFLOW IS PROTOCOL-DRIVEN.
          </h2>
        </div>

        {/* Process Timeline Grid */}
        <div className="process-grid" style={gridStyles}>
          {/* Phase 1 */}
          <div className="process-card" style={cardStyles}>
            <div style={stepRowStyles}>
              <span style={stepNumStyles}>01</span>
              <span className="meta-tag" style={stepTagStyles}>[ ANALYSIS & GAP SCOPING ]</span>
            </div>
            <h3 style={stepTitleStyles}>Deep Technical Audit</h3>
            <p style={stepTextStyles}>
              We audit your domain infrastructure, site speeds, funnel dropoffs, and operational bottlenecks. We define a checklist that details FCP indices, user paths, and integration targets.
            </p>
          </div>

          {/* Phase 2 */}
          <div className="process-card" style={cardStyles}>
            <div style={stepRowStyles}>
              <span style={stepNumStyles}>02</span>
              <span className="meta-tag" style={stepTagStyles}>[ DYNAMIC PROTOTYPING ]</span>
            </div>
            <h3 style={stepTitleStyles}>Atmospheric Brand & UI Systems</h3>
            <p style={stepTextStyles}>
              We establish proprietary visual systems, styling tokens, grid lines, and high-converting user pathways. We prototype components using modern typography standards, ensuring zero stock templates.
            </p>
          </div>

          {/* Phase 3 */}
          <div className="process-card" style={cardStyles}>
            <div style={stepRowStyles}>
              <span style={stepNumStyles}>03</span>
              <span className="meta-tag" style={stepTagStyles}>[ CORE ENGINEERING ]</span>
            </div>
            <h3 style={stepTitleStyles}>Production Launch & Automations</h3>
            <p style={stepTextStyles}>
              We write clean React components, fast databases, and custom API pipelines. We integrate automated background cron triggers and custom generative AI assets for product showcases.
            </p>
          </div>

          {/* Phase 4 */}
          <div className="process-card" style={cardStyles}>
            <div style={stepRowStyles}>
              <span style={stepNumStyles}>04</span>
              <span className="meta-tag" style={stepTagStyles}>[ GROWTH RUNS ]</span>
            </div>
            <h3 style={stepTitleStyles}>Conversion & Performance Tuning</h3>
            <p style={stepTextStyles}>
              We measure performance indicators (Core Web Vitals, speed indexes, active leads generated). We iteratively tune caching policies, local SEO visibility, and email flow automations to drive growth.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          width: 100%;
        }
        @media (max-width: 1199px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 768px) {
          .process-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const processSectionStyles = {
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
  padding: '2.25rem 2rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  borderRadius: '2px',
  transition: 'var(--transition-smooth)'
};

const stepRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginBottom: '2.5rem'
};

const stepNumStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '2.25rem',
  fontWeight: '500',
  color: 'var(--color-accent)',
  lineHeight: '1'
};

const stepTagStyles = {
  color: 'var(--color-text-secondary)',
  fontSize: '0.6rem',
  fontWeight: '600'
};

const stepTitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.95rem',
  fontWeight: '800',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.04em',
  marginBottom: '1rem',
  textTransform: 'uppercase'
};

const stepTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.825rem',
  lineHeight: '1.6',
  color: 'var(--color-text-secondary)',
  margin: 0
};
