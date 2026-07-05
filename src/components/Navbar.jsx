/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate active section
      const sections = ['hero', 'about', 'categories', 'showcase', 'process', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset for sticky header

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // 2. Calculate scroll progress percentage
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 72; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { label: 'About', target: 'about' },
    { label: 'Services', target: 'categories' },
    { label: 'Work', target: 'showcase' },
    { label: 'Contact', target: 'contact' }
  ];

  return (
    <header className="navbar-header" style={headerStyles}>
      <div className="container" style={navContainerStyles}>
        
        {/* Left Side: Brand Logo & Status System */}
        <div style={leftColStyles}>
          <a 
            href="#hero" 
            className="link-editorial" 
            style={logoStyles}
            onClick={(e) => handleLinkClick(e, 'hero')}
          >
            CONVERGE<span style={logoMarkStyles}>®</span>
          </a>
          
          <div style={coordsWrapStyles} className="desktop-coords">
            <span style={coordsTextStyles}>[ 22.5726° N, 88.3639° E ]</span>
            <span className="status-indicator" style={statusIndStyles}>
              <span className="pulsing-dot" style={pulsingDotStyles}></span>
              <span style={statusTextStyles}>ONLINE</span>
            </span>
          </div>
        </div>

        {/* Center/Right: Desktop Navigation */}
        <nav className="desktop-nav" style={desktopNavStyles}>
          {navItems.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                className="link-editorial"
                style={{
                  ...navLinkStyles,
                  color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                  fontWeight: isActive ? '600' : '400'
                }}
                onClick={(e) => handleLinkClick(e, item.target)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle (tactile touch target size) */}
        <button
          className="btn-editorial mobile-menu-toggle"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          style={hamburgerButtonStyles}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Full Screen Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" style={mobileOverlayStyles}>
            <div style={mobileOverlayContentStyles}>
              {navItems.map((item) => {
                const isActive = activeSection === item.target;
                return (
                  <a
                    key={item.target}
                    href={`#${item.target}`}
                    className="link-editorial"
                    style={{
                      ...mobileNavLinkStyles,
                      color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    }}
                    onClick={(e) => handleLinkClick(e, item.target)}
                  >
                    {item.label.toUpperCase()}
                  </a>
                );
              })}
              <div style={mobileOverlayFooterStyles}>
                <p style={{ fontSize: '13px', fontFamily: 'var(--font-sans)', fontWeight: '600', color: 'var(--color-text-primary)' }}>hello@convergedigitals.com</p>
                <p style={{ fontSize: '11px', marginTop: '6px', letterSpacing: '0.05em' }}>[ 22.5726° N, 88.3639° E ]</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scroll Progress Bar */}
      <div 
        style={{
          ...progressStyles,
          width: `${scrollProgress}%`
        }} 
        className="scroll-progress-line"
      />

      {/* CSS adjustments */}
      <style>{`
        @keyframes navPulse {
          0% { transform: scale(0.9); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.4; }
        }
        .pulsing-dot {
          animation: navPulse 1.8s infinite;
        }
        @media (max-width: 768px) {
          .desktop-nav, .desktop-coords { display: none !important; }
          .mobile-menu-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

/* Styles */
const headerStyles = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  height: '72px',
  backgroundColor: 'rgba(242, 240, 235, 0.85)', // Warm stone opacity
  backdropFilter: 'blur(8px)',
  borderBottom: '1px solid var(--color-border)',
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center'
};

const navContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '100%'
};

const leftColStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const logoStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.25rem',
  fontWeight: '700',
  letterSpacing: '0.06em',
  display: 'flex',
  alignItems: 'center',
  height: '48px', // touch-friendly
  padding: '0 4px',
  color: 'var(--color-text-primary)'
};

const logoMarkStyles = {
  fontSize: '0.6rem',
  alignSelf: 'flex-start',
  marginTop: '2px',
  marginLeft: '1px'
};

const coordsWrapStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  borderLeft: '1px solid var(--color-border)',
  paddingLeft: '1.5rem',
  height: '24px'
};

const coordsTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.65rem',
  fontWeight: '600',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.02em'
};

const statusIndStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px'
};

const pulsingDotStyles = {
  width: '5px',
  height: '5px',
  borderRadius: '50%',
  backgroundColor: 'var(--color-accent)',
  display: 'inline-block'
};

const statusTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.6rem',
  fontWeight: '700',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.06em'
};

const desktopNavStyles = {
  display: 'flex',
  gap: '2.5rem',
  alignItems: 'center'
};

const navLinkStyles = {
  fontSize: '0.8rem',
  fontWeight: '600',
  letterSpacing: '0.06em',
  padding: '8px 0',
  fontFamily: 'var(--font-sans)',
  textTransform: 'uppercase',
  transition: 'color 0.3s ease'
};

const hamburgerButtonStyles = {
  display: 'none',
  background: 'transparent',
  border: 'none',
  padding: '12px', // Touch size 44x44px min
  color: 'var(--color-text-primary)',
  height: '48px',
  width: '48px',
  borderRadius: '4px'
};

const mobileOverlayStyles = {
  position: 'fixed',
  top: '72px',
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'var(--color-bg)',
  borderTop: '1px solid var(--color-border)',
  zIndex: 999,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '2rem',
  animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
};

const mobileOverlayContentStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
  alignItems: 'center',
  justifyContent: 'center',
  flexGrow: 1
};

const mobileNavLinkStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '2rem',
  letterSpacing: '0.05em',
  padding: '12px',
  textAlign: 'center',
  width: '100%'
};

const mobileOverlayFooterStyles = {
  textAlign: 'center',
  borderTop: '1px solid var(--color-border)',
  width: '100%',
  paddingTop: '2rem',
  color: 'var(--color-text-secondary)'
};

const progressStyles = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  height: '2px',
  backgroundColor: 'var(--color-accent)',
  transition: 'width 0.1s ease-out'
};
