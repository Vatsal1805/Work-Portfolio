import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Calendar, Users, Target, ShieldCheck } from 'lucide-react';

export default function About() {
  const [isVennHovered, setIsVennHovered] = useState(false);
  const [isNoteHovered, setIsNoteHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const vennRef = useRef(null);
  // Auto-merge circles on scroll if viewed on mobile/touch screen
  const isVennInView = useInView(vennRef, { once: false, amount: 0.4 });
  const isMerged = isTouchDevice ? isVennInView : isVennHovered;

  return (
    <section id="about" className="theme-light border-b" style={aboutSectionStyles}>
      <div className="container" style={gridWrapperStyles}>
        {/* Left Column: Heading and Morphing Venn Diagram */}
        <div style={leftColStyles}>
          <div style={tagContainerStyles}>
            <span className="meta-tag" style={tagStyles}>[ 02 // PARTNERSHIP PHILOSOPHY ]</span>
          </div>
          <h2 className="section-title" style={headingStyles}>
            ALIGNING DIGITAL DEPTH WITH YOUR VISION.
          </h2>
 
          {/* Morphing Venn Diagram Visual */}
          <div 
            ref={vennRef}
            style={vennWrapperStyles}
            onMouseEnter={() => setIsVennHovered(true)}
            onMouseLeave={() => setIsVennHovered(false)}
            aria-label="Interactive Venn Diagram showing alignment between Client Vision and Converge Execution"
          >
            <svg viewBox="0 0 400 240" style={vennSvgStyles}>
              {/* Left Circle: Client Domain */}
              <motion.circle
                cx={isMerged ? 175 : 140}
                cy="120"
                r="70"
                fill="none"
                stroke="#A0A0A0"
                strokeWidth="1.5"
                animate={{ cx: isMerged ? 175 : 140 }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              />
              <motion.text
                x="140"
                y="124"
                textAnchor="middle"
                fill="#1A1A1A"
                style={{
                  ...vennTextStyles,
                  fill: '#1A1A1A',
                  fontWeight: '700'
                }}
                animate={{ opacity: isMerged ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              >
                YOUR VISION
              </motion.text>

              {/* Right Circle: Converge Skills */}
              <motion.circle
                cx={isMerged ? 225 : 260}
                cy="120"
                r="70"
                fill="none"
                stroke="#A0A0A0"
                strokeWidth="1.5"
                animate={{ cx: isMerged ? 225 : 260 }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              />
              <motion.text
                x="260"
                y="124"
                textAnchor="middle"
                fill="#1A1A1A"
                style={{
                  ...vennTextStyles,
                  fill: '#1A1A1A',
                  fontWeight: '700'
                }}
                animate={{ opacity: isMerged ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              >
                OUR ENGINE
              </motion.text>

              {/* Middle Intersection Glow with Dynamic Morphing Lens */}
              <motion.path
                d={isMerged 
                  ? "M 200 54.6 A 70 70 0 0 1 200 185.4 A 70 70 0 0 1 200 54.6 Z" 
                  : "M 200 110 A 70 70 0 0 1 200 130 A 70 70 0 0 1 200 110 Z"
                }
                fill="rgba(255, 46, 0, 0.08)"
                stroke="#FF2E00"
                strokeWidth="1.5"
                animate={{ 
                  d: isMerged 
                    ? "M 200 54.6 A 70 70 0 0 1 200 185.4 A 70 70 0 0 1 200 54.6 Z" 
                    : "M 200 110 A 70 70 0 0 1 200 130 A 70 70 0 0 1 200 110 Z",
                  opacity: isMerged ? 1 : 0
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              />

              {/* Shared Label */}
              <motion.text
                x="200"
                y="124"
                textAnchor="middle"
                fill="#FF2E00"
                style={{
                  ...vennTextStyles,
                  fontSize: '9px',
                  fontWeight: '800',
                  letterSpacing: '0.08em',
                  fill: '#FF2E00'
                }}
                animate={{ opacity: isMerged ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                CO-CREATION
              </motion.text>
            </svg>
            <div style={vennHoverTipStyles}>
              {isTouchDevice 
                ? (isMerged ? "SHARED GOALS // SHARED VELOCITY ALIGNED" : "[ SCROLL TO ALIGN PROTOCOLS ]") 
                : (isMerged ? "SHARED GOALS // SHARED VELOCITY" : "[ HOVER TO MERGE PROTOCOLS ]")}
            </div>
          </div>
        </div>

        {/* Right Column: Statement & Bento Trust Cards */}
        <div style={rightColStyles}>
          <p className="body-large" style={aboutTextStyles}>
            We act as your dedicated digital product team. Converge was founded on a simple principle: transparency. We don't hide behind account managers or showy pitch decks. You work directly with the builders, engineers, and creatives who translate your domain expertise into scalable growth.
          </p>
          
          {/* Bento Trust Cards Container */}
          <div style={bentoWrapperStyles}>
            {/* Card 1 */}
            <div className="process-card" style={bentoCardStyles}>
              <div style={bentoHeaderStyles}>
                <Users size={16} style={{ color: 'var(--color-accent)' }} />
                <h3 style={bentoTitleStyles}>DIRECT ACCESS</h3>
              </div>
              <p style={bentoTextStyles}>
                Collaborate directly with the engineers building your system. No manager filters or delayed communications. You share a Slack space and have daily access to active builds.
              </p>
            </div>

            {/* Card 2 */}
            <div className="process-card" style={bentoCardStyles}>
              <div style={bentoHeaderStyles}>
                <Target size={16} style={{ color: 'var(--color-accent)' }} />
                <h3 style={bentoTitleStyles}>SHARED GOALS</h3>
              </div>
              <p style={bentoTextStyles}>
                We align our metrics with your business outcomes. If a design doesn't drive order leads or an automated script doesn't save your team manual hours, our job is not complete.
              </p>
            </div>

            {/* Card 3 */}
            <div className="process-card" style={bentoCardStyles}>
              <div style={bentoHeaderStyles}>
                <ShieldCheck size={16} style={{ color: 'var(--color-accent)' }} />
                <h3 style={bentoTitleStyles}>PREDICTABLE VELOCITY</h3>
              </div>
              <p style={bentoTextStyles}>
                Clear sprint roadmaps, weekly demos, and predictable shipping. You know exactly what features are launching and when, keeping deployment friction to absolute zero.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Founder's Note Card */}
      <div className="container" style={noteContainerStyles}>
        <motion.div 
          className="process-card"
          style={noteCardStyles}
          onMouseEnter={() => setIsNoteHovered(true)}
          onMouseLeave={() => setIsNoteHovered(false)}
          animate={{ y: isNoteHovered ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div style={noteTextWrapperStyles}>
            <span className="meta-tag" style={noteLabelStyles}>[ FOUNDER'S NOTE ]</span>
            <p style={noteBodyStyles}>
              "We don't pitch and delegate. You collaborate directly with the creators of your system. Let's see if we are a mutual fit."
            </p>
          </div>
          
          {/* Slide-out booking drawer */}
          <motion.div 
            style={{
              overflow: 'hidden',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              height: isNoteHovered ? 'auto' : 0,
              marginTop: isNoteHovered ? '1.5rem' : 0
            }}
            initial={{ height: 0, marginTop: 0 }}
            animate={{ 
              height: isNoteHovered ? 48 : 0,
              marginTop: isNoteHovered ? 24 : 0
            }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          >
            <a 
              href="https://cal.com/converge-digitals/15min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-editorial cta-unfold-btn"
              style={noteBtnStyles}
            >
              <Calendar size={14} style={{ marginRight: '8px' }} />
              <span>BOOK A DIRECT CO-CREATION SESSION</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .cta-unfold-btn {
          width: 100%;
          height: 48px;
          border: 1px solid var(--color-text-primary) !important;
          background-color: var(--color-text-primary) !important;
          color: var(--color-bg) !important;
          font-family: var(--font-sans);
          font-size: 0.725rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          transition: var(--transition-fast);
        }
        .cta-unfold-btn:hover {
          background-color: var(--color-accent) !important;
          border-color: var(--color-accent) !important;
          color: var(--color-bg) !important;
        }

        @media (max-width: 991px) {
          #about .container {
            flex-direction: column !important;
            gap: 2.5rem !important;
            padding-top: 4rem !important;
            padding-bottom: 4rem !important;
          }
          #about .container > div {
            width: 100% !important;
            max-width: 100% !important;
            padding-right: 0 !important;
          }
          .about-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
}

const aboutSectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)'
};

const gridWrapperStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '4rem',
  paddingTop: '6rem',
  paddingBottom: '0'
};

const noteContainerStyles = {
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  paddingTop: '3rem',
  paddingBottom: '6rem'
};

const leftColStyles = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start'
};

const tagContainerStyles = {
  marginBottom: '1.25rem'
};

const tagStyles = {
  color: 'var(--color-text-secondary)'
};

const headingStyles = {
  color: 'var(--color-text-primary)',
  textTransform: 'uppercase'
};

const vennWrapperStyles = {
  width: '100%',
  maxWidth: '400px',
  border: '1px dashed var(--color-border)',
  borderRadius: '2px',
  padding: '1.5rem',
  marginTop: '3rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: 'rgba(15, 15, 15, 0.01)'
};

const vennSvgStyles = {
  width: '100%',
  height: '100%'
};

const vennTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '8px',
  fontWeight: '700',
  letterSpacing: '0.04em',
  textAnchor: 'middle'
};

const vennHoverTipStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '700',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.04em',
  marginTop: '0.5rem'
};

const rightColStyles = {
  flex: 1.2,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
};

const aboutTextStyles = {
  marginBottom: '3rem',
  fontFamily: 'var(--font-sans)',
  color: 'var(--color-text-secondary)',
  lineHeight: '1.7'
};

const bentoWrapperStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  width: '100%',
  className: 'about-bento-grid'
};

const bentoCardStyles = {
  backgroundColor: 'rgba(15, 15, 15, 0.01)',
  border: '1px solid var(--color-border)',
  padding: '1.5rem 1.75rem',
  borderRadius: '2px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '8px'
};

const bentoHeaderStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px'
};

const bentoTitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '800',
  color: 'var(--color-text-primary)',
  letterSpacing: '0.06em'
};

const bentoTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  lineHeight: '1.55',
  color: 'var(--color-text-secondary)',
  margin: 0
};

const noteCardStyles = {
  width: '100%',
  maxWidth: '800px',
  border: '1px solid var(--color-text-primary)',
  padding: '1.75rem 2rem',
  borderRadius: '2px',
  backgroundColor: '#FFF',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column'
};

const noteTextWrapperStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
};

const noteLabelStyles = {
  fontSize: '0.625rem',
  fontWeight: '700',
  color: 'var(--color-accent)'
};

const noteBodyStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.15rem',
  fontStyle: 'italic',
  color: '#0F0F0F',
  margin: 0,
  lineHeight: '1.5'
};

const noteBtnStyles = {
  borderRadius: '2px'
};
