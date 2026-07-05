/* Hallmark · macrostructure: ServicesList · nav: N5 · footer: Ft5 · contrast: pass · slop: pass */
import React from 'react';

export default function CategoryOverview() {
  return (
    <section id="services" className="theme-dark border-b" style={servicesSectionStyles}>
      <div className="container" style={contentWrapperStyles}>
        
        {/* Asymmetric 2-Column Services Layout */}
        <div className="services-layout">
          
          {/* Left Column: Heading & Lede */}
          <div className="services-left-col">
            <h2 className="section-title" style={headingStyles}>
              DIVERSE GROWTH<br />INFRASTRUCTURES.
            </h2>
            <p style={servicesLedeStyles}>
              We engineer high-performance systems and visual assets. Rather than standard generic templates, we design proprietary architectures that scale conversion indices and automate manual workflows.
            </p>
          </div>

          {/* Right Column: Custom Editorial Rows */}
          <div className="services-list">
            
            {/* Row 1: Code */}
            <div className="service-row-item border-b">
              <div className="service-meta">
                <span className="service-num">01 // CODE</span>
                <h3 className="service-row-title">WEB & APP ENGINEERING</h3>
              </div>
              <p className="service-row-text">
                Deploying highly robust React/Vite application architectures, booking engines, catalogs, and dynamic storefronts optimized for FCP speed indices, core web vitals, and user conversions.
              </p>
            </div>

            {/* Row 2: Branding */}
            <div className="service-row-item border-b">
              <div className="service-meta">
                <span className="service-num">02 // BRAND</span>
                <h3 className="service-row-title">IDENTITY & BRAND DESIGN</h3>
              </div>
              <p className="service-row-text">
                Architecting memorable corporate brand directories, visual design tokens, type standards, and tactile styling systems that establish trust and convert leads into digital growth.
              </p>
            </div>

            {/* Row 3: AI Work */}
            <div className="service-row-item">
              <div className="service-meta">
                <span className="service-num">03 // INTELLIGENCE</span>
                <h3 className="service-row-title">AI AUTOMATIONS & PHOTOGRAPHY</h3>
              </div>
              <p className="service-row-text">
                Building high-fidelity AI-generated product mockups, customized photography workflows, lead capture automations, and LLM-orchestrated pipelines to streamline manual business operations.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Stylesheet for custom layout alignment */}
      <style>{`
        .services-layout {
          display: grid;
          grid-template-columns: 1.1fr 1.9fr;
          gap: 4rem;
          width: 100%;
        }

        .services-left-col {
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 120px;
          height: fit-content;
        }

        .services-list {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .service-row-item {
          display: grid;
          grid-template-columns: 1.2fr 1.8fr;
          gap: 2rem;
          padding: 2.5rem 0;
          border-color: var(--color-border);
          transition: var(--transition-fast);
        }

        .service-row-item:first-child {
          padding-top: 0;
        }

        .service-row-item:last-child {
          padding-bottom: 0;
        }

        .service-meta {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .service-num {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--color-accent);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .service-row-title {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--color-text-primary);
          letter-spacing: 0.04em;
          text-transform: uppercase;
          line-height: 1.2;
        }

        .service-row-text {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          line-height: 1.7;
          color: var(--color-text-secondary);
          margin: 0;
          padding-top: 2px;
        }

        @media (max-width: 991px) {
          .services-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .services-left-col {
            position: static;
            height: auto;
          }
          .service-row-item {
            grid-template-columns: 1fr;
            gap: 0.75rem;
            padding: 2rem 0;
          }
        }
      `}</style>
    </section>
  );
}

const servicesSectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  paddingTop: '6rem',
  paddingBottom: '6rem'
};

const contentWrapperStyles = {
  display: 'flex',
  flexDirection: 'column'
};

const headingStyles = {
  color: 'var(--color-text-primary)',
  textTransform: 'uppercase',
  lineHeight: '1.1'
};

const servicesLedeStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '1rem',
  lineHeight: '1.65',
  color: 'var(--color-text-secondary)',
  marginTop: '1.5rem',
  maxWidth: '380px'
};
