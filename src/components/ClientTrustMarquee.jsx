/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React from 'react';

export default function ClientTrustMarquee() {
  return (
    <section id="trust-marquee" className="theme-light border-b" style={marqueeSectionStyles}>
      <div style={badgeWrapperStyles}>
        <span className="meta-tag" style={badgeStyles}>TRUSTED BY CLIENTS ACROSS GLOBAL NETWORKS</span>
      </div>
      
      <div className="marquee-wrapper" style={marqueeWrapperStyles}>
        <div className="marquee-content" style={marqueeContentStyles}>
          {/* Logo set 1 */}
          <span style={logoTextStyles}>MAHESH MASALA</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>OCEAN BLUE</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>STHEER UK</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>VNS HOSTEL</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>SSI INSTITUTE</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>ENKI FARM</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>GANPATI COMPUTERS</span>
          <span style={logoDividerStyles}>✦</span>

          {/* Logo set 2 (duplicate for infinite loop) */}
          <span style={logoTextStyles}>MAHESH MASALA</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>OCEAN BLUE</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>STHEER UK</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>VNS HOSTEL</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>SSI INSTITUTE</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>ENKI FARM</span>
          <span style={logoDividerStyles}>✦</span>
          <span style={logoTextStyles}>GANPATI COMPUTERS</span>
          <span style={logoDividerStyles}>✦</span>
        </div>
      </div>

      <style>{`
        .marquee-wrapper {
          overflow: hidden;
          width: 100%;
          display: flex;
        }
        .marquee-content {
          display: flex;
          white-space: nowrap;
          animation: scrollMarquee 25s linear infinite;
        }
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

const marqueeSectionStyles = {
  width: '100%',
  padding: '2.5rem 0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  overflow: 'hidden'
};

const badgeWrapperStyles = {
  marginBottom: '1rem'
};

const badgeStyles = {
  fontSize: '0.625rem',
  color: 'var(--color-text-secondary)',
  fontWeight: '700',
  letterSpacing: '0.08em'
};

const marqueeWrapperStyles = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  position: 'relative'
};

const marqueeContentStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '3rem'
};

const logoTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '1.25rem',
  fontWeight: '800',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase'
};

const logoDividerStyles = {
  color: 'var(--color-accent)',
  fontSize: '1rem'
};
