/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const [activeTab, setActiveTab] = useState('code');
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  
  // State for magnetic button attraction
  const [btnCoords, setBtnCoords] = useState({ x: 0, y: 0 });

  // GSAP Entrance Animations
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Stagger character words
    tl.from('.hero-badge-reveal', {
      opacity: 0,
      y: 10,
      duration: 0.6,
      delay: 0.2
    })
    .from('.hero-title-word', {
      opacity: 0,
      y: 35,
      stagger: 0.12,
      duration: 0.8
    }, '-=0.4')
    .from('.hero-switcher-reveal', {
      opacity: 0,
      y: 12,
      duration: 0.6
    }, '-=0.4')
    .from('.hero-desc-reveal', {
      opacity: 0,
      y: 15,
      duration: 0.6
    }, '-=0.5')
    .from('.hero-btn-reveal', {
      opacity: 0,
      scale: 0.95,
      duration: 0.5
    }, '-=0.4')
    .from('.showcase-frame-container', {
      opacity: 0,
      scale: 0.98,
      y: 15,
      duration: 0.8
    }, '-=0.6');
  }, { scope: containerRef });

  const handleScrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('featured-work');
    if (el) {
      const offset = 72;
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

  // Magnetic Button Cursor Tracking
  const handleButtonMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    // Find center point coordinates of the button
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // Calculate cursor delta
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    // Pull factor (pull 25% of cursor offset)
    setBtnCoords({ x: deltaX * 0.25, y: deltaY * 0.25 });
  };

  const handleButtonMouseLeave = () => {
    setBtnCoords({ x: 0, y: 0 });
  };

  const tabContent = {
    code: {
      tag: "01 // SYSTEM STACK",
      title: "WEB & APP ENGINEERING",
      desc: "We build highly robust React/Vite architectures, fast database pipelines, booking engines, and custom directories optimized for speed and conversion indices.",
      cta: "Explore Deployed Systems",
      image: "/screenshots/stheer-uk.png",
      imgAlt: "STHEER UK Enterprise Website UI Showcase",
      badge: "99.9% VITALS"
    },
    brand: {
      tag: "02 // VISUAL DNA",
      title: "IDENTITY & DESIGN TOKENS",
      desc: "We design memorable brand guidelines, proprietary typographic pairings, visual design tokens, and packaging assets that command trust and local SEO authority.",
      cta: "Explore Brand Portfolios",
      image: "/screenshots/mahesh-masala.png",
      imgAlt: "Mahesh Masala Brand Directory and Storefront Showcase",
      badge: "BRAND SYSTEM"
    },
    ai: {
      tag: "03 // GENERATIVE LAB",
      title: "AI AUTOMATIONS & PHOTOGRAPHY",
      desc: "We engineer customized AI-generated product photography, high-fidelity media assets, and automated workflows that streamline manual operations and generate leads.",
      cta: "Explore AI Creative Assets",
      image: "/screenshots/enki-mushrooms.png",
      imgAlt: "ENKI Farm AI Photography & Creative Imagery Showcase",
      badge: "AI DESIGN"
    }
  };

  const current = tabContent[activeTab];

  return (
    <section id="hero" className="theme-dark" style={heroSectionStyles} ref={containerRef}>
      
      {/* 🔮 Framer Motion Ambient Background Glowing Orbs */}
      <div style={backgroundOrbsWrapperStyles}>
        {/* Orb 1: Swiss Red (Top Right) */}
        <motion.div
          style={redOrbStyles}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Orb 2: Slate Purple (Bottom Left) */}
        <motion.div
          style={purpleOrbStyles}
          animate={{
            x: [0, -30, 45, 0],
            y: [0, 35, -25, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      {/* Dynamic Content Container */}
      <div className="container hero-content-wrap" style={heroContainerStyles}>
        {/* Left Column: Text Content & Switcher */}
        <div className="hero-text-col" style={heroTextColStyles}>
          <div style={badgeContainerStyles} className="hero-badge-reveal">
            <span className="meta-tag" style={badgeStyles}>{current.tag}</span>
          </div>
          
          <h1 className="display-title" style={heroHeadingStyles}>
            <span style={lineWrapStyles}>
              <span className="hero-title-word" style={wordInlineStyles}>WE</span>{' '}
              <span className="hero-title-word" style={wordInlineStyles}>ENGINEER</span>
            </span>
            <br />
            <span style={lineWrapStyles}>
              <span className="hero-title-word" style={wordInlineStyles}>DIGITAL</span>{' '}
              <span className="hero-title-word" style={wordInlineStyles}>GROWTH.</span>
            </span>
          </h1>
          
          {/* Service Switcher Tabs */}
          <div className="hero-tab-switcher hero-switcher-reveal">
            {['code', 'brand', 'ai'].map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`tab-btn ${activeTab === tabKey ? 'is-active' : ''}`}
              >
                {tabKey === 'code' && '01 CODE'}
                {tabKey === 'brand' && '02 BRAND'}
                {tabKey === 'ai' && '03 AI WORK'}
              </button>
            ))}
          </div>

          <h3 className="dynamic-service-title">{current.title}</h3>
          <p className="body-large dynamic-service-desc hero-desc-reveal" style={heroSubtitleStyles}>
            {current.desc}
          </p>
          
          {/* 🧲 Magnetic CTA Action Button */}
          <div style={heroCtaWrapStyles} className="hero-btn-reveal">
            <motion.a 
              ref={buttonRef}
              href="#featured-work" 
              className="btn-editorial hero-cta-btn" 
              style={heroBtnStyles}
              onClick={handleScrollToWork}
              onMouseMove={handleButtonMouseMove}
              onMouseLeave={handleButtonMouseLeave}
              animate={{ x: btnCoords.x, y: btnCoords.y }}
              transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            >
              <span>{current.cta}</span>
              <ArrowDown size={15} style={{ marginLeft: '8px' }} />
            </motion.a>
          </div>
        </div>

        {/* Right Column: Visual Frame Showcase */}
        <div className="hero-visual-col" style={heroVisualColStyles}>
          <div className="showcase-frame-container">
            {/* CODE (STHEER UK) Visual Frame */}
            <div className={`showcase-frame-card ${activeTab === 'code' ? 'is-active' : ''}`}>
              <figure className="showcase-visual-frame border">
                <img 
                  src={tabContent.code.image} 
                  alt={tabContent.code.imgAlt} 
                  className="showcase-img" 
                  fetchPriority="high" 
                />
              </figure>
              <div className="showcase-badge">{tabContent.code.badge}</div>
            </div>

            {/* BRAND (MAHESH MASALA) Visual Frame */}
            <div className={`showcase-frame-card ${activeTab === 'brand' ? 'is-active' : ''}`}>
              <figure className="showcase-visual-frame border">
                <img 
                  src={tabContent.brand.image} 
                  alt={tabContent.brand.imgAlt} 
                  className="showcase-img" 
                />
              </figure>
              <div className="showcase-badge">{tabContent.brand.badge}</div>
            </div>

            {/* AI WORK (ENKI FARM) Visual Frame */}
            <div className={`showcase-frame-card ${activeTab === 'ai' ? 'is-active' : ''}`}>
              <figure className="showcase-visual-frame border">
                <img 
                  src={tabContent.ai.image} 
                  alt={tabContent.ai.imgAlt} 
                  className="showcase-img" 
                />
              </figure>
              <div className="showcase-badge">{tabContent.ai.badge}</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-cta-btn {
          position: relative;
          overflow: hidden;
          background: transparent;
          color: var(--color-text-primary) !important;
          border: 1px solid var(--color-text-primary) !important;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 28px;
          font-family: var(--font-sans);
          font-size: 0.825rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          height: 48px;
          transition: var(--transition-fast);
          z-index: 1;
        }
        .hero-cta-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: #F2F0EB;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: -1;
        }
        .hero-cta-btn:hover {
          color: #0F0F0F !important;
          border-color: #F2F0EB !important;
        }
        .hero-cta-btn:hover::before {
          transform: scaleX(1);
        }
        .hero-cta-btn:active {
          transform: scale(0.97);
        }

        /* Tactile Tab Switcher */
        .hero-tab-switcher {
          display: flex;
          gap: 12px;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid rgba(242, 240, 235, 0.1);
          padding-bottom: 0.75rem;
          width: 100%;
        }

        .tab-btn {
          background: transparent;
          border: none;
          font-family: var(--font-sans);
          font-size: 0.725rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-text-secondary);
          padding: 6px 12px;
          cursor: pointer;
          border-radius: 2px;
          border: 1px solid transparent;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .tab-btn:hover {
          color: #F2F0EB;
          border-color: rgba(242, 240, 235, 0.15);
          background-color: rgba(255, 255, 255, 0.02);
        }

        .tab-btn.is-active {
          color: #F2F0EB;
          border-color: var(--color-accent);
          background-color: rgba(255, 46, 0, 0.05);
        }

        .dynamic-service-title {
          font-family: var(--font-sans);
          font-size: 1.15rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--color-accent);
          margin-bottom: 0.35rem;
          animation: fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .dynamic-service-desc {
          animation: fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Showcase Frame Styling */
        .showcase-frame-container {
          position: relative;
          width: 100%;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .showcase-frame-card {
          position: absolute;
          width: 100%;
          max-width: 440px;
          opacity: 0;
          pointer-events: none;
          transform: scale(0.96) translateY(10px);
          transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 1;
        }

        .showcase-frame-card.is-active {
          opacity: 1;
          pointer-events: auto;
          transform: scale(1) translateY(0);
          z-index: 5;
        }

        .showcase-visual-frame {
          width: 100%;
          max-width: 440px;
          background-color: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(242, 240, 235, 0.12);
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.45);
          aspect-ratio: 16 / 10;
          margin: 0;
        }

        .showcase-visual-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
          filter: grayscale(8%) contrast(101%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s ease;
        }

        .showcase-visual-frame:hover img {
          transform: scale(1.025);
          filter: none;
        }

        .showcase-badge {
          position: absolute;
          bottom: -12px;
          right: 20px;
          font-family: var(--font-sans);
          font-size: 0.6rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: #0F0F0F;
          background-color: #F2F0EB;
          border: 1px solid var(--color-border);
          padding: 4px 10px;
          border-radius: 2px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          text-transform: uppercase;
          z-index: 10;
        }
        
        .theme-dark .showcase-badge {
          background-color: #F2F0EB;
          color: #0F0F0F;
          border-color: rgba(242, 240, 235, 0.15);
        }

        @media (max-width: 991px) {
          .hero-content-wrap {
            flex-direction: column !important;
            gap: 2.5rem !important;
            padding-top: 40px !important;
            padding-bottom: 40px !important;
            min-height: auto !important;
          }
          .hero-text-col {
            width: 100% !important;
            max-width: 100% !important;
            padding-right: 0 !important;
          }
          .hero-visual-col {
            width: 100% !important;
            height: 320px !important;
          }
          .showcase-frame-container {
            height: 320px;
          }
        }
        
        @media (max-width: 576px) {
          .hero-tab-switcher {
            flex-wrap: wrap;
            gap: 8px;
          }
          .tab-btn {
            font-size: 0.65rem;
            padding: 6px 12px;
            flex: 1;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}

/* Inline Styles */
const heroSectionStyles = {
  minHeight: '100vh',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  borderBottom: '1px solid var(--color-border)',
  position: 'relative',
  paddingTop: '72px',
  overflow: 'hidden'
};

const backgroundOrbsWrapperStyles = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  pointerEvents: 'none',
  zIndex: 0
};

const redOrbStyles = {
  position: 'absolute',
  top: '15%',
  right: '10%',
  width: '280px',
  height: '280px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 46, 0, 0.05)',
  filter: 'blur(75px)'
};

const purpleOrbStyles = {
  position: 'absolute',
  bottom: '15%',
  left: '5%',
  width: '320px',
  height: '320px',
  borderRadius: '50%',
  backgroundColor: 'rgba(110, 68, 220, 0.04)',
  filter: 'blur(90px)'
};

const heroContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexGrow: 1,
  gap: '4rem',
  paddingTop: '1.5rem',
  paddingBottom: '1.5rem',
  position: 'relative',
  zIndex: 2
};

const heroTextColStyles = {
  flex: 1.1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  paddingRight: '1rem'
};

const badgeContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '1rem',
  overflow: 'hidden'
};

const badgeStyles = {
  color: 'var(--color-text-secondary)',
  fontSize: '0.7rem',
  fontWeight: '600',
  letterSpacing: '0.06em'
};

const heroHeadingStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: 'clamp(2.25rem, 5.2vw, 3.5rem)',
  color: 'var(--color-text-primary)',
  marginBottom: '1.25rem',
  textTransform: 'uppercase',
  lineHeight: '1.05'
};

const lineWrapStyles = {
  display: 'inline-block',
  overflow: 'hidden',
  verticalAlign: 'bottom'
};

const wordInlineStyles = {
  display: 'inline-block'
};

const heroSubtitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontWeight: '400',
  lineHeight: '1.65',
  color: 'var(--color-text-secondary)',
  marginBottom: '1.75rem',
  maxWidth: '540px',
  overflow: 'hidden'
};

const heroCtaWrapStyles = {
  display: 'flex'
};

const heroBtnStyles = {
  borderRadius: '2px'
};

const heroVisualColStyles = {
  flex: 0.9,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};
