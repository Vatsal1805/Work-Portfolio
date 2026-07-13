import React, { useState, useRef, useEffect } from 'react';
import { projects } from '../data/projects';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, Pause, Filter } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

// Mockup Simulator for Social / Branding Campaigns
function MobileCampaignMockup({ project }) {
  const [activeTab, setActiveTab] = useState(
    project.slides && project.slides.length > 0 ? 'gallery' : 'video'
  );
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Determine active slides list or video
  const isVideoActive = activeTab === 'video';
  const activeSlides = project.slides || [];

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % activeSlides.length);
  };

  const handlePrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const showTabs = activeSlides.length > 0 && project.video;

  return (
    <div style={mockupContainerStyles}>
      {/* Simulation Selector Tabs (Only show if both slides and video exist) */}
      {showTabs && (
        <div style={tabWrapperStyles}>
          <button
            onClick={() => {
              setActiveTab('gallery');
              setSlideIdx(0);
              setIsPlaying(false);
            }}
            style={{
              ...tabBtnStyles,
              borderBottomColor: activeTab === 'gallery' ? 'var(--color-accent)' : 'transparent',
              color: activeTab === 'gallery' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'
            }}
          >
            DECK VIEW
          </button>
          
          <button
            onClick={() => {
              setActiveTab('video');
              setIsPlaying(true);
            }}
            style={{
              ...tabBtnStyles,
              borderBottomColor: activeTab === 'video' ? 'var(--color-accent)' : 'transparent',
              color: activeTab === 'video' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'
            }}
          >
            PROMO REEL
          </button>
        </div>
      )}

      {/* Styled Phone Frame */}
      <div className="phone-frame" style={phoneFrameStyles}>
        {/* Notch */}
        <div style={phoneNotchStyles}></div>

        <div style={phoneScreenStyles}>
          {isVideoActive && project.video ? (
            <div style={videoPlayerContainerStyles}>
              <video
                src={project.video}
                autoPlay={isPlaying}
                loop
                muted
                playsInline
                style={videoElementStyles}
                onClick={() => setIsPlaying(!isPlaying)}
              />
              <button 
                onClick={() => setIsPlaying(!isPlaying)} 
                style={videoControlBtnStyles}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>
          ) : (
            activeSlides.length > 0 && (
              <div style={slideDeckWrapperStyles}>
                {/* Buttery-Smooth CSS Translation sliding track - Zero Flashing */}
                <div 
                  style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: `translateX(-${slideIdx * 100}%)`
                  }}
                >
                  {activeSlides.map((slideSrc, sIdx) => (
                    <div 
                      key={sIdx} 
                      style={{
                        minWidth: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#FAF9F6'
                      }}
                    >
                      <img 
                        src={slideSrc} 
                        alt={`Slide ${sIdx + 1}`} 
                        style={slideImageStyles}
                        draggable="false"
                      />
                    </div>
                  ))}
                </div>

                {/* Left/Right controls */}
                {activeSlides.length > 1 && (
                  <>
                    <button onClick={handlePrevSlide} style={leftSlideArrowStyles} className="btn-editorial">
                      <ChevronLeft size={16} />
                    </button>
                    <button onClick={handleNextSlide} style={rightSlideArrowStyles} className="btn-editorial">
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {/* Index overlay */}
                <div style={slideIndicatorStyles}>
                  {slideIdx + 1} / {activeSlides.length}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

// Archive Card Component with Hover-to-Play Video or Hover Slider
function ArchiveGridCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const shouldPlay = isTouchDevice ? isInView : isHovered;

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const slides = project.slides || [];

  return (
    <motion.div
      ref={ref}
      style={archiveCardStyles}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {/* Visual Container */}
      <div style={archiveVisualStyles}>
        {project.video ? (
          <div style={archiveVideoWrapStyles}>
            {shouldPlay ? (
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                style={archiveVideoStyles}
              />
            ) : (
              <img 
                src={project.image || (slides.length > 0 ? slides[0] : '')} 
                alt={project.title} 
                style={archiveImgStyles} 
              />
            )}
            {!shouldPlay && (
              <div style={archiveVideoIndicatorStyles}>
                <Play size={10} style={{ marginRight: '4px' }} />
                <span>VIDEO REEL</span>
              </div>
            )}
          </div>
        ) : slides.length > 0 ? (
          <div style={archiveSlideWrapStyles}>
            <img 
              src={slides[slideIdx]} 
              alt={project.title} 
              style={archiveImgStyles} 
            />
            {slides.length > 1 && isHovered && (
              <div style={miniSliderNavStyles}>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(prev => (prev - 1 + slides.length) % slides.length);
                  }}
                  style={miniNavBtnStyles}
                >
                  ‹
                </button>
                <span style={miniNavIndicatorStyles}>{slideIdx + 1}/{slides.length}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(prev => (prev + 1) % slides.length);
                  }}
                  style={miniNavBtnStyles}
                >
                  ›
                </button>
              </div>
            )}
          </div>
        ) : project.image ? (
          <div style={archiveSlideWrapStyles}>
            <img 
              src={project.image} 
              alt={project.title} 
              style={archiveImgStyles} 
            />
          </div>
        ) : (
          <div style={archivePlaceholderStyles}>
            <span>VISUAL ASSET</span>
          </div>
        )}
      </div>

      {/* Info Container */}
      <div style={archiveInfoStyles}>
        <div style={archiveMetaStyles}>
          <span style={archiveCategoryStyles}>
            {project.category === 'webdev' ? 'CODE' : project.category === 'ai' ? 'AI' : 'BRAND'}
          </span>
          <span style={archiveYearStyles}>{project.year}</span>
        </div>
        <h4 style={archiveTitleStyles}>{project.title}</h4>
        <p style={archiveTaglineStyles}>{project.tagline}</p>
        
        <div style={archiveFooterStyles}>
          <span style={archiveVerdictStyles}>{project.result}</span>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={archiveLinkStyles}
          >
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// Dedicated flag ship row component to isolate state and performance
function FlagshipProjectRow({ project, idx }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const shouldPlay = isTouchDevice ? isInView : isHovered;

  const isEven = idx % 2 === 0;
  const isWeb = project.category === 'webdev';

  return (
    <div 
      ref={ref}
      className="featured-project-row"
      style={{
        ...rowStyles,
        flexDirection: isEven ? 'row' : 'row-reverse'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual Column */}
      <div style={visualColStyles}>
        {isWeb ? (
          <div className="browser-frame">
            <div className="browser-header">
              <div className="browser-dots">
                <div className="browser-dot"></div>
                <div className="browser-dot"></div>
                <div className="browser-dot"></div>
              </div>
              <div className="browser-address">
                {project.link.replace('https://www.', '').replace('https://', '')}
              </div>
              <div style={{ width: '20px' }}></div>
            </div>
            <div className="browser-body" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
              <img 
                src={project.image} 
                alt={`${project.title} Interface`} 
                className="browser-screenshot"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  opacity: shouldPlay && project.video ? 0 : 1,
                  transition: 'opacity 0.4s ease',
                  zIndex: 2
                }}
              />
              {project.video && shouldPlay && (
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                    zIndex: 1
                  }}
                />
              )}
            </div>
          </div>
        ) : (
          <MobileCampaignMockup project={project} />
        )}
      </div>

      {/* Details Column */}
      <div style={detailsColStyles}>
        <div style={projectMetaStyles}>
          <span style={yearStyles}>{project.year}</span>
          <span style={metaDividerStyles}>/</span>
          <span style={taglineStyles}>{project.tagline}</span>
        </div>
        
        <h3 style={titleStyles}>{project.title}</h3>
        
        <p style={descriptionStyles}>{project.description}</p>
        
        {/* Verdict Block */}
        <div style={resultBoxStyles}>
          <span style={resultLabelStyles}>OUTCOME / VERDICT</span>
          <span style={resultValStyles}>{project.result}</span>
        </div>

        {/* Deliverables tags */}
        <div style={tagsContainerStyles}>
          {project.deliverables.map((tag, tIdx) => (
            <span key={tIdx} style={tagItemStyles}>
              {tag}
            </span>
          ))}
        </div>

        {/* Visit link */}
        <div style={actionWrapStyles}>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="link-editorial"
            style={actionLinkStyles}
          >
            <span>{isWeb ? 'Visit Live Platform' : 'View Campaign Source'}</span>
            <ArrowUpRight size={14} style={{ marginLeft: '4px' }} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [filter, setFilter] = useState('all');

  // Featured flagship case studies in alternating layout rows
  const featuredIds = ['stheer-uk', 'blue-velunor', 'mahesh-masala', 'sonata-poze'];
  const featured = projects.filter(p => featuredIds.includes(p.id));

  // Secondary archive project listing filtered inside a grid
  const archives = projects.filter(p => !featuredIds.includes(p.id));
  
  const filteredArchives = archives.filter(p => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="featured-work" className="theme-light border-b" style={sectionStyles}>
      <div className="container" style={wrapperStyles}>
        {/* Header */}
        <div style={headerStyles}>
          <div style={badgeContainerStyles}>
            <span className="meta-tag" style={badgeStyles}>[ 03 // DIGITAL PORTFOLIO ]</span>
          </div>
          <h2 className="section-title" style={headingStyles}>
            PROVEN IN PRODUCTION.
          </h2>
        </div>

        {/* Flagship Case Studies */}
        <div style={listStyles}>
          {featured.map((project, idx) => (
            <FlagshipProjectRow key={project.id} project={project} idx={idx} />
          ))}
        </div>

        {/* Separator */}
        <hr style={separatorStyles} />

        {/* Generative Archives Grid */}
        <div style={archiveSectionStyles}>
          <div style={archiveHeaderStyles}>
            <div>
              <span className="meta-tag" style={badgeStyles}>[ ARCHIVED ENGAGEMENTS ]</span>
              <h3 style={archiveMainHeadingStyles}>THE CAMPAIGN ARCHIVE</h3>
            </div>

            {/* Filter controls */}
            <div style={filterContainerStyles}>
              <Filter size={12} style={{ color: 'var(--color-text-secondary)', marginRight: '6px' }} />
              <button 
                onClick={() => setFilter('all')} 
                style={{ ...filterBtnStyles, borderBottomColor: filter === 'all' ? 'var(--color-accent)' : 'transparent' }}
              >
                ALL
              </button>
              <button 
                onClick={() => setFilter('webdev')} 
                style={{ ...filterBtnStyles, borderBottomColor: filter === 'webdev' ? 'var(--color-accent)' : 'transparent' }}
              >
                CODE
              </button>
              <button 
                onClick={() => setFilter('branding')} 
                style={{ ...filterBtnStyles, borderBottomColor: filter === 'branding' ? 'var(--color-accent)' : 'transparent' }}
              >
                BRANDING
              </button>
              <button 
                onClick={() => setFilter('ai')} 
                style={{ ...filterBtnStyles, borderBottomColor: filter === 'ai' ? 'var(--color-accent)' : 'transparent' }}
              >
                AI
              </button>
            </div>
          </div>

          {/* Grid layout */}
          <div className="archive-grid" style={archiveGridStyles}>
            <AnimatePresence mode="popLayout">
              {filteredArchives.map((proj) => (
                <ArchiveGridCard key={proj.id} project={proj} />
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>

      <style>{`
        .browser-frame {
          width: 100%;
          max-width: 520px;
          background-color: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: 6px;
          overflow: hidden;
          box-shadow: 0 15px 45px rgba(15, 15, 15, 0.05);
          display: flex;
          flex-direction: column;
        }

        .browser-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background-color: rgba(15, 15, 15, 0.02);
          border-bottom: 1px solid var(--color-border);
          height: 32px;
        }

        .browser-dots {
          display: flex;
          gap: 5px;
        }

        .browser-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--color-border-hover);
        }

        .browser-address {
          font-family: var(--font-sans);
          font-size: 0.625rem;
          color: var(--color-text-secondary);
          background-color: var(--color-bg);
          border: 1px solid var(--color-border);
          padding: 1px 16px;
          border-radius: 3px;
          max-width: 180px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .browser-body {
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          position: relative;
          background-color: #FFF;
        }

        .browser-screenshot {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
        }

        .archive-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          width: 100%;
        }

        @media (max-width: 991px) {
          .featured-project-row {
            flex-direction: column !important;
            gap: 2.5rem !important;
          }
          .featured-project-row > div {
            width: 100% !important;
            padding: 0 !important;
          }
          .archive-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
        }

        @media (max-width: 767px) {
          .archive-grid {
            grid-template-columns: 1fr !important;
          }
          .archive-header-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

const sectionStyles = {
  width: '100%',
  backgroundColor: 'var(--color-bg)',
  borderColor: 'var(--color-border)',
  paddingTop: '6rem',
  paddingBottom: '6rem'
};

const wrapperStyles = {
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

const listStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6.5rem',
  width: '100%'
};

const rowStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '5rem',
  width: '100%'
};

const visualColStyles = {
  flex: 1.1,
  width: '50%',
  position: 'relative',
  display: 'flex',
  justifyContent: 'center'
};

const detailsColStyles = {
  flex: 0.9,
  width: '50%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
};

const projectMetaStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '1rem'
};

const yearStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '700',
  color: 'var(--color-accent)'
};

const metaDividerStyles = {
  color: 'var(--color-border-hover)',
  fontSize: '0.75rem'
};

const taglineStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '600',
  color: 'var(--color-text-secondary)',
  textTransform: 'uppercase',
  letterSpacing: '0.02em'
};

const titleStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '2rem',
  color: 'var(--color-text-primary)',
  marginBottom: '1.25rem',
  textTransform: 'uppercase'
};

const descriptionStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.9rem',
  lineHeight: '1.65',
  color: 'var(--color-text-secondary)',
  marginBottom: '2rem'
};

const resultBoxStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  borderLeft: '2px solid var(--color-accent)',
  paddingLeft: '1rem',
  marginBottom: '2rem'
};

const resultLabelStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '700',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.04em'
};

const resultValStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.825rem',
  fontWeight: '700',
  color: 'var(--color-text-primary)'
};

const tagsContainerStyles = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginBottom: '2.25rem'
};

const tagItemStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.675rem',
  fontWeight: '600',
  color: 'var(--color-text-secondary)',
  backgroundColor: 'rgba(15, 15, 15, 0.03)',
  border: '1px solid var(--color-border)',
  padding: '3px 10px',
  borderRadius: '2px'
};

const actionWrapStyles = {
  display: 'flex'
};

const actionLinkStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  fontWeight: '700',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'var(--color-text-primary)'
};

/* Mockup Phone Styles */
const mockupContainerStyles = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  maxWidth: '320px'
};

const tabWrapperStyles = {
  display: 'flex',
  justifyContent: 'center',
  gap: '12px',
  marginBottom: '1.5rem',
  width: '100%',
  borderBottom: '1px solid var(--color-border)',
  paddingBottom: '6px'
};

const tabBtnStyles = {
  background: 'none',
  border: 'none',
  borderBottom: '2px solid transparent',
  fontSize: '0.65rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  padding: '4px 6px',
  cursor: 'pointer',
  outline: 'none',
  transition: 'var(--transition-fast)'
};

const phoneFrameStyles = {
  width: '280px',
  height: '560px',
  borderRadius: '32px',
  border: '10px solid var(--color-text-primary)',
  backgroundColor: '#0F0F0F',
  position: 'relative',
  boxShadow: '0 20px 40px rgba(15, 15, 15, 0.1)',
  overflow: 'hidden'
};

const phoneNotchStyles = {
  position: 'absolute',
  top: '0',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '100px',
  height: '18px',
  backgroundColor: 'var(--color-text-primary)',
  borderBottomLeftRadius: '12px',
  borderBottomRightRadius: '12px',
  zIndex: 100
};

const phoneScreenStyles = {
  width: '100%',
  height: '100%',
  position: 'relative',
  backgroundColor: 'var(--color-bg)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden'
};

const slideDeckWrapperStyles = {
  width: '100%',
  height: '100%',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#FAF9F6'
};

const slideImageStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'contain'
};

const leftSlideArrowStyles = {
  position: 'absolute',
  left: '8px',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  border: '1px solid var(--color-border)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  zIndex: 10
};

const rightSlideArrowStyles = {
  position: 'absolute',
  right: '8px',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  border: '1px solid var(--color-border)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  zIndex: 10
};

const slideIndicatorStyles = {
  position: 'absolute',
  bottom: '16px',
  left: '50%',
  transform: 'translateX(-50%)',
  backgroundColor: 'rgba(15, 15, 15, 0.85)',
  color: '#F2F0EB',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  padding: '4px 10px',
  borderRadius: '10px',
  zIndex: 10
};

const videoPlayerContainerStyles = {
  width: '100%',
  height: '100%',
  position: 'relative',
  backgroundColor: '#0F0F0F'
};

const videoElementStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  cursor: 'pointer'
};

const videoControlBtnStyles = {
  position: 'absolute',
  bottom: '16px',
  right: '16px',
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 46, 0, 0.95)',
  border: 'none',
  color: '#F2F0EB',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  zIndex: 10,
  outline: 'none'
};

/* Separator Line */
const separatorStyles = {
  border: 'none',
  borderTop: '1px solid var(--color-border)',
  margin: '4rem 0'
};

/* Archives Grid Styles */
const archiveSectionStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem',
  width: '100%'
};

const archiveGridStyles = {};

const archiveHeaderStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  className: 'archive-header-row',
  width: '100%',
  borderBottom: '1px solid var(--color-border)',
  paddingBottom: '1.5rem'
};

const archiveMainHeadingStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.75rem',
  color: 'var(--color-text-primary)',
  marginTop: '0.75rem',
  textTransform: 'uppercase'
};

const filterContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px'
};

const filterBtnStyles = {
  background: 'none',
  border: 'none',
  borderBottom: '2px solid transparent',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.675rem',
  fontWeight: '700',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.06em',
  padding: '6px 12px',
  cursor: 'pointer',
  transition: 'var(--transition-fast)',
  outline: 'none'
};

/* Archive Grid Card Styles */
const archiveCardStyles = {
  backgroundColor: 'rgba(15, 15, 15, 0.01)',
  border: '1px solid var(--color-border)',
  borderRadius: '2px',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  transition: 'var(--transition-fast)'
};

const archiveVisualStyles = {
  width: '100%',
  aspectRatio: '4/3',
  position: 'relative',
  backgroundColor: '#FAF9F6',
  borderBottom: '1px solid var(--color-border)',
  overflow: 'hidden'
};

const archiveVideoWrapStyles = {
  width: '100%',
  height: '100%',
  position: 'relative',
  backgroundColor: '#0F0F0F'
};

const archiveVideoStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
};

const archiveVideoIndicatorStyles = {
  position: 'absolute',
  bottom: '12px',
  right: '12px',
  backgroundColor: 'rgba(15, 15, 15, 0.8)',
  color: '#FAF9F6',
  fontSize: '0.575rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  padding: '3px 8px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center'
};

const archiveSlideWrapStyles = {
  width: '100%',
  height: '100%',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const archiveImgStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'contain'
};

const miniSliderNavStyles = {
  position: 'absolute',
  bottom: '10px',
  left: '50%',
  transform: 'translateX(-50%)',
  backgroundColor: 'rgba(15, 15, 15, 0.85)',
  padding: '2px 8px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  zIndex: 10
};

const miniNavBtnStyles = {
  background: 'none',
  border: 'none',
  color: '#FAF9F6',
  fontSize: '0.85rem',
  fontWeight: '700',
  cursor: 'pointer',
  padding: '0 4px',
  outline: 'none'
};

const miniNavIndicatorStyles = {
  color: '#FAF9F6',
  fontSize: '0.55rem',
  fontFamily: 'var(--font-sans)',
  fontWeight: '600'
};

const archivePlaceholderStyles = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--color-border-hover)',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.725rem',
  fontWeight: '700',
  letterSpacing: '0.06em'
};

const archiveInfoStyles = {
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  flex: 1
};

const archiveMetaStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '0.75rem'
};

const archiveCategoryStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.575rem',
  fontWeight: '700',
  color: 'var(--color-accent)',
  letterSpacing: '0.06em',
  border: '1px solid rgba(255, 46, 0, 0.15)',
  padding: '2px 6px',
  borderRadius: '10px'
};

const archiveYearStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.625rem',
  fontWeight: '600',
  color: 'var(--color-text-secondary)'
};

const archiveTitleStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '1rem',
  fontWeight: '800',
  color: 'var(--color-text-primary)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.02em'
};

const archiveTaglineStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  lineHeight: '1.5',
  color: 'var(--color-text-secondary)',
  marginBottom: '1.5rem',
  flex: 1
};

const archiveFooterStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTop: '1px solid var(--color-border)',
  paddingTop: '0.85rem'
};

const archiveVerdictStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.65rem',
  fontWeight: '700',
  color: 'var(--color-text-primary)'
};

const archiveLinkStyles = {
  color: 'var(--color-text-secondary)',
  display: 'flex',
  alignItems: 'center'
};
