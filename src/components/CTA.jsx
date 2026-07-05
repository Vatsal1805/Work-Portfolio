/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import React, { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      return;
    }
    
    setStatus('loading');
    setTimeout(() => {
      // Simulate successful webhook trigger
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section id="cta" className="theme-dark border-b" style={ctaSectionStyles}>
      <div className="container" style={contentWrapperStyles}>
        {/* Heading */}
        <h2 className="display-title" style={headingStyles}>
          SCALE YOUR SYSTEM.
        </h2>

        {/* Description */}
        <p className="body-large" style={subtitleStyles}>
          Let's analyze your digital channels, identify scaling bottlenecks, and construct high-performance visual assets & platforms. Get in touch to schedule a technical systems review.
        </p>

        {/* Lead Capture Form */}
        <div style={formWrapperStyles}>
          <form onSubmit={handleSubmit} style={formStyles}>
            <input
              type="email"
              placeholder="ENTER EMAIL ADDRESS"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              style={inputStyles}
              className={`input-editorial ${status === 'error' ? 'is-error' : ''} ${status === 'success' ? 'is-success' : ''}`}
              disabled={status === 'loading' || status === 'success'}
            />
            <button
              type="submit"
              className={`btn-editorial cta-submit-btn ${status === 'loading' ? 'is-loading' : ''} ${status === 'success' ? 'is-success' : ''} ${status === 'error' ? 'is-error' : ''}`}
              style={btnStyles}
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'idle' && 'INQUIRE NOW'}
              {status === 'loading' && ''}
              {status === 'success' && '✓ SUCCESS'}
              {status === 'error' && '✗ RETRY'}
            </button>
          </form>
          
          {/* Status Message Panel */}
          {status === 'success' && (
            <p style={statusMsgStyles} className="cta-success-msg">✓ System registered. Our team will contact you within 12 hours.</p>
          )}
          {status === 'error' && (
            <p style={statusMsgErrorStyles} className="cta-error-msg">✗ Please enter a valid email address before submitting.</p>
          )}
        </div>
      </div>

      <style>{`
        .cta-submit-btn {
          position: relative;
          overflow: hidden;
          background: #F2F0EB !important;
          color: #0F0F0F !important;
          border: 1px solid #F2F0EB !important;
          transition: var(--transition-fast);
          z-index: 1;
        }
        .cta-submit-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: var(--color-accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: -1;
        }
        .cta-submit-btn:hover {
          color: #F2F0EB !important;
          border-color: var(--color-accent) !important;
        }
        .cta-submit-btn:hover::before {
          transform: scaleX(1);
        }

        .cta-success-msg {
          color: var(--color-success) !important;
        }
        .cta-error-msg {
          color: var(--color-error) !important;
        }

        @media (max-width: 768px) {
          #cta form {
            flex-direction: column !important;
            height: auto !important;
            gap: 1rem;
            border: none !important;
            background: transparent !important;
          }
          #cta input {
            border: 1px solid var(--color-border) !important;
            height: 48px !important;
            padding: 0 1.25rem !important;
            width: 100% !important;
          }
          #cta button {
            width: 100% !important;
            height: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}

const ctaSectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  paddingTop: '7rem',
  paddingBottom: '7.5rem'
};

const contentWrapperStyles = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  maxWidth: '720px'
};

const badgeContainerStyles = {
  marginBottom: '1.5rem'
};

const badgeStyles = {
  color: 'var(--color-text-secondary)'
};

const headingStyles = {
  color: 'var(--color-text-primary)',
  marginBottom: '1.5rem',
  textTransform: 'uppercase'
};

const subtitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '1rem',
  lineHeight: '1.7',
  color: 'var(--color-text-secondary)',
  marginBottom: '3rem'
};

const formWrapperStyles = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
};

const formStyles = {
  display: 'flex',
  width: '100%',
  maxWidth: '480px',
  height: '52px',
  border: '1px solid var(--color-border)',
  borderRadius: '2px',
  overflow: 'hidden',
  backgroundColor: 'rgba(255, 255, 255, 0.01)',
  transition: 'var(--transition-fast)'
};

const inputStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '600',
  letterSpacing: '0.04em',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: 'var(--color-text-primary)',
  flexGrow: 1,
  padding: '0 1.5rem',
  width: '1px' // flex fix
};

const btnStyles = {
  height: '100%',
  padding: '0 2rem',
  fontSize: '0.75rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  border: 'none',
  borderRadius: 0,
  cursor: 'pointer'
};

const statusMsgStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '600',
  marginTop: '1rem'
};

const statusMsgErrorStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '600',
  marginTop: '1rem'
};
