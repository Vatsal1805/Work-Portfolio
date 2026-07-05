/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useState } from 'react';
import { ArrowUp, Calendar, Copy, Check } from 'lucide-react';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('growth@converge.digital');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer id="footer" className="theme-dark border-t" style={footerSectionStyles}>
      <div className="container" style={wrapperStyles}>
        {/* Top Row: Brand & Quick links */}
        <div style={topRowStyles} className="border-b">
          <div style={brandColStyles}>
            <span style={brandHeadingStyles}>CONVERGE®</span>
            <p style={brandTextStyles}>
              We partner with forward-thinking businesses and funded startups to engineer growth channels that perform under load.
            </p>
          </div>

          <div style={linksColStyles}>
            <span style={colLabelStyles}>NAVIGATION DIRECTORY</span>
            <div style={linkListStyles}>
              <a href="#hero" style={linkItemStyles} className="link-editorial">01 // TOP SECTION</a>
              <a href="#about" style={linkItemStyles} className="link-editorial">02 // ABOUT POSITIONING</a>
              <a href="#services" style={linkItemStyles} className="link-editorial">03 // CAPABILITIES</a>
              <a href="#featured-work" style={linkItemStyles} className="link-editorial">04 // PROOF DEPLOYMENTS</a>
            </div>
          </div>

          <div style={linksColStyles}>
            <span style={colLabelStyles}>CONTACT TRIGGERS</span>
            <div style={linkListStyles}>
              {/* Copy Email button trigger */}
              <button 
                onClick={handleCopyEmail} 
                style={emailBtnStyles}
                className="link-editorial"
                title="Copy email to clipboard"
              >
                <span>growth@converge.digital</span>
                {copied ? (
                  <Check size={12} style={iconSuccessStyles} />
                ) : (
                  <Copy size={12} style={iconStyles} />
                )}
              </button>
              
              {/* Sync Calendar trigger link */}
              <a 
                href="https://cal.com/converge-digitals/15min" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={linkItemStyles} 
                className="link-editorial"
              >
                <span>02 // SYNC CAL.COM SESSION</span>
                <Calendar size={12} style={iconStyles} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Legal & Coordinates */}
        <div style={bottomRowStyles}>
          <div style={legalBoxStyles}>
            <span style={legalTextStyles}>© {new Date().getFullYear()} CONVERGE DIGITALS. ALL RIGHTS RESERVED.</span>
            <span style={dividerStyles}>//</span>
            <span style={legalTextStyles}>SPEED PROTOCOL: SECURE</span>
          </div>

          <div style={actionBoxStyles}>
            <a 
              href="#hero" 
              onClick={handleScrollTop}
              className="link-editorial"
              style={topLinkStyles}
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} style={{ marginLeft: '4px' }} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        #footer button {
          background: transparent;
          border: none;
          color: inherit;
          padding: 0;
          cursor: pointer;
          outline: none;
        }

        @media (max-width: 991px) {
          #footer .border-b {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 2.5rem;
            padding-bottom: 2.5rem !important;
          }
          #footer .border-b > div {
            width: 100% !important;
            max-width: 100% !important;
          }
          .footer-bottom-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.5rem;
          }
        }
      `}</style>
    </footer>
  );
}

const footerSectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  paddingTop: '5rem',
  paddingBottom: '3rem'
};

const wrapperStyles = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%'
};

const topRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  paddingBottom: '4rem',
  borderColor: 'var(--color-border)',
  width: '100%'
};

const brandColStyles = {
  flex: 1.2,
  maxWidth: '360px',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const brandHeadingStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.875rem',
  fontWeight: '800',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.08em'
};

const brandTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.8rem',
  lineHeight: '1.65',
  color: 'var(--color-text-secondary)',
  margin: 0
};

const linksColStyles = {
  flex: 0.9,
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

const colLabelStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '700',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.06em'
};

const linkListStyles = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '12px'
};

const linkItemStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '600',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.04em',
  display: 'flex',
  alignItems: 'center',
  width: 'fit-content'
};

const emailBtnStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '600',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.04em',
  display: 'flex',
  alignItems: 'center',
  width: 'fit-content',
  gap: '6px'
};

const iconStyles = {
  color: 'var(--color-text-secondary)',
  marginLeft: '4px'
};

const iconSuccessStyles = {
  color: 'var(--color-success)',
  marginLeft: '4px'
};

const bottomRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingTop: '2.5rem',
  width: '100%',
  className: 'footer-bottom-row'
};

const legalBoxStyles = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '12px'
};

const legalTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '600',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.02em'
};

const dividerStyles = {
  color: 'var(--color-border)',
  fontSize: '0.65rem'
};

const actionBoxStyles = {
  display: 'flex'
};

const topLinkStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.675rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  color: 'var(--color-text-primary)',
  display: 'flex',
  alignItems: 'center'
};
