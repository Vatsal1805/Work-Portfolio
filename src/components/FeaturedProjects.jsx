/* Hallmark · macrostructure: CollapsiblePortfolio · nav: N5 · footer: Ft5 · contrast: pass · slop: pass */
import React, { useState } from 'react';
import { projects } from '../data/projects';
import { ArrowUpRight, Search, ChevronDown, ChevronUp } from 'lucide-react';

export default function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState('webdev');
  const [isDirOpen, setIsDirOpen] = useState(false);
  const [directoryFilter, setDirectoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter flagships by selected category tab (showing up to 3 projects)
  const flagships = projects
    .filter(p => p.category === activeCategory)
    .slice(0, 3);

  // Filter full directory list
  const filteredDirectory = projects.filter(project => {
    const matchesFilter = directoryFilter === 'all' || project.category === directoryFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleScrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('featured-work');
    if (el) {
      const offset = 72;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="featured-work" className="theme-light border-b" style={sectionStyles}>
      <div className="container" style={wrapperStyles}>
        {/* Header Area */}
        <div style={headerStyles}>
          <h2 className="section-title" style={headingStyles}>
            PROVEN IN PRODUCTION.
          </h2>
        </div>

        {/* Flagship Category Tabs */}
        <div className="flagship-categories-tabs">
          {['webdev', 'branding', 'ai'].map((catKey) => (
            <button
              key={catKey}
              onClick={() => setActiveCategory(catKey)}
              className={`flagship-tab-btn ${activeCategory === catKey ? 'is-active' : ''}`}
            >
              {catKey === 'webdev' && '01 // CODE'}
              {catKey === 'branding' && '02 // BRAND'}
              {catKey === 'ai' && '03 // AI WORK'}
            </button>
          ))}
        </div>

        {/* Projects Alternating Flagship List */}
        <div style={listStyles}>
          {flagships.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={project.id} 
                className="featured-project-row"
                style={{
                  ...rowStyles,
                  flexDirection: isEven ? 'row' : 'row-reverse'
                }}
              >
                {/* Visual Screenshot Frame ( Banish AI dots chrome ) */}
                <div style={visualColStyles}>
                  <figure className="showcase-visual-frame">
                    <img 
                      src={project.image} 
                      alt={`${project.title} Interface Screen`} 
                      className="showcase-img"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </figure>
                </div>

                {/* Details Column */}
                <div style={detailsColStyles}>
                  <div style={projectMetaStyles}>
                    <span style={yearStyles}>{project.year}</span>
                    <span style={metaDividerStyles}>/</span>
                    <span style={taglineStyles}>{project.tagline}</span>
                  </div>
                  
                  <h3 style={titleStyles}>
                    {project.title}
                    <span className={`status-text-badge ${project.status.toLowerCase()}`}>
                      {project.status}
                    </span>
                  </h3>
                  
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

                  {/* External Action */}
                  <div style={actionWrapStyles}>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="link-editorial"
                      style={actionLinkStyles}
                    >
                      <span>Visit Live Platform</span>
                      <ArrowUpRight size={14} style={{ marginLeft: '4px' }} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible Directory Toggle */}
        <div className="directory-trigger-wrap">
          <button 
            className="btn-directory-trigger" 
            onClick={() => setIsDirOpen(!isDirOpen)}
          >
            <span>{isDirOpen ? 'COLLAPSE SYSTEM DIRECTORY' : 'EXPLORE SYSTEM DIRECTORY'}</span>
            {isDirOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Collapsible Panel */}
        {isDirOpen && (
          <div className="directory-collapsible-panel">
            {/* Toolbar Search / Filter */}
            <div className="directory-toolbar">
              <div className="directory-filter-group">
                {['all', 'webdev', 'branding', 'ai'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setDirectoryFilter(cat)}
                    className={`directory-filter-btn ${directoryFilter === cat ? 'is-active' : ''}`}
                  >
                    {cat === 'all' && 'All Systems'}
                    {cat === 'webdev' && 'Web/App'}
                    {cat === 'branding' && 'Branding'}
                    {cat === 'ai' && 'AI & Automation'}
                  </button>
                ))}
              </div>

              <div className="directory-search-wrapper">
                <Search size={14} style={{ color: 'var(--color-text-secondary)', marginRight: '8px' }} />
                <input
                  type="text"
                  placeholder="Search directory..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="directory-search-input"
                />
              </div>
            </div>

            {/* Grid Items */}
            {filteredDirectory.length > 0 ? (
              <div className="directory-grid">
                {filteredDirectory.map((project) => (
                  <div key={project.id} className="directory-card">
                    <figure className="showcase-visual-frame" style={{ border: 'none', borderBottom: '1px solid var(--color-border)', borderRadius: '0' }}>
                      <img src={project.image} alt={project.title} className="showcase-img" />
                    </figure>
                    <div className="directory-card-body">
                      <div style={cardHeaderRowStyles}>
                        <h4 style={cardTitleStyles}>{project.title}</h4>
                        <div style={statusWrapperStyles}>
                          <span className={`status-dot ${project.status.toLowerCase()}`}></span>
                          <span style={statusTextStyles}>{project.status}</span>
                        </div>
                      </div>
                      <p style={cardTextStyles}>{project.tagline}</p>
                      <div style={metricBoxStyles}>
                        <span style={metricNumStyles}>{project.metricValue}</span>
                        <span style={metricLabelStyles}>{project.metricLabel}</span>
                      </div>
                      <div style={cardActionRowStyles}>
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="link-editorial"
                          style={cardActionLinkStyles}
                        >
                          <span>Visit Live Platform</span>
                          <ArrowUpRight size={12} style={{ marginLeft: '2px' }} />
                        </a>
                        <span style={cardCategoryTagStyles}>{project.category.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="directory-empty-state">
                <p>No client systems matching your query were found.</p>
              </div>
            )}
          </div>
        )}

      </div>

      <style>{`
        /* Categories navigation */
        .flagship-categories-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 3.5rem;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 1rem;
          width: 100%;
        }

        .flagship-tab-btn {
          background: transparent;
          border: none;
          font-family: var(--font-sans);
          font-size: 0.725rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-text-secondary);
          padding: 8px 18px;
          cursor: pointer;
          border-radius: 2px;
          border: 1px solid transparent;
          transition: var(--transition-fast);
        }

        .flagship-tab-btn:hover {
          color: var(--color-text-primary);
          border-color: var(--color-border-hover);
        }

        .flagship-tab-btn.is-active {
          color: var(--color-text-primary);
          border-color: var(--color-accent);
          background-color: rgba(255, 46, 0, 0.03);
        }

        .status-text-badge {
          font-family: var(--font-sans);
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 2px 6px;
          border-radius: 2px;
          margin-left: 10px;
          display: inline-block;
          vertical-align: middle;
        }
        .status-text-badge.live {
          color: var(--color-success);
          border: 1px solid var(--color-success);
          background-color: rgba(22, 163, 74, 0.03);
        }
        .status-text-badge.ongoing {
          color: #F59E0B;
          border: 1px solid #F59E0B;
          background-color: rgba(245, 158, 11, 0.03);
        }

        .showcase-visual-frame {
          width: 100%;
          background-color: rgba(15, 15, 15, 0.01);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
          aspect-ratio: 16 / 10;
          margin: 0;
          transition: var(--transition-smooth);
        }

        .showcase-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
          filter: grayscale(10%) contrast(100%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .showcase-visual-frame:hover img {
          transform: scale(1.025);
          filter: none;
        }

        /* Collapsible Directory */
        .directory-trigger-wrap {
          display: flex;
          justify-content: center;
          margin-top: 5rem;
          width: 100%;
        }

        .btn-directory-trigger {
          background-color: transparent;
          color: var(--color-text-primary);
          border: 1px solid var(--color-border);
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 14px 32px;
          border-radius: 2px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: var(--transition-fast);
        }

        .btn-directory-trigger:hover {
          border-color: var(--color-text-primary);
          background-color: rgba(15, 15, 15, 0.02);
        }

        .directory-collapsible-panel {
          width: 100%;
          border-top: 1px solid var(--color-border);
          margin-top: 4rem;
          padding-top: 4rem;
          animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .directory-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
          width: 100%;
          gap: 1.5rem;
        }

        .directory-filter-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .directory-filter-btn {
          font-family: var(--font-sans);
          font-size: 0.675rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          background-color: transparent;
          border: 1px solid var(--color-border);
          padding: 8px 16px;
          border-radius: 2px;
          cursor: pointer;
          transition: var(--transition-fast);
          color: var(--color-text-secondary);
        }

        .directory-filter-btn:hover {
          color: var(--color-text-primary);
          border-color: var(--color-border-hover);
        }

        .directory-filter-btn.is-active {
          color: var(--color-text-primary);
          border-color: var(--color-accent);
          background-color: rgba(255, 46, 0, 0.03);
          font-weight: 700;
        }

        .directory-search-wrapper {
          display: flex;
          align-items: center;
          border: 1px solid var(--color-border);
          border-radius: 2px;
          padding: 0 1rem;
          height: 38px;
          min-width: 260px;
          background-color: rgba(255, 255, 255, 0.5);
        }

        .directory-search-input {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          border: none;
          outline: none;
          background: transparent;
          color: var(--color-text-primary);
          width: 100%;
          height: 100%;
        }

        .directory-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          width: 100%;
        }

        /* Card styles inside directory */
        .directory-card {
          display: flex;
          flex-direction: column;
          background-color: rgba(255, 255, 255, 0.3);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          overflow: hidden;
          transition: var(--transition-smooth);
        }
        
        .directory-card:hover {
          border-color: var(--color-border-hover);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.04);
        }

        .directory-card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
        }
        .status-dot.live { background-color: var(--color-success); }
        .status-dot.ongoing { background-color: #F59E0B; }

        .directory-empty-state {
          width: 100%;
          text-align: center;
          padding: 4rem 0;
          color: var(--color-text-secondary);
          font-family: var(--font-sans);
          font-size: 0.875rem;
          border: 1px dashed var(--color-border);
        }

        @media (max-width: 991px) {
          .featured-project-row {
            flex-direction: column !important;
            gap: 2rem !important;
          }
          .featured-project-row > div {
            width: 100% !important;
            padding: 0 !important;
          }
          .directory-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .directory-toolbar {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 1.5rem !important;
          }
        }

        @media (max-width: 768px) {
          .directory-grid {
            grid-template-columns: 1fr !important;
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
  position: 'relative'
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
  textTransform: 'uppercase',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%'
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

const cardHeaderRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '0.5rem',
  width: '100%'
};

const cardTitleStyles = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.25rem',
  fontWeight: '500',
  color: 'var(--color-text-primary)'
};

const statusWrapperStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px'
};

const statusTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.55rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  color: 'var(--color-text-secondary)',
  textTransform: 'uppercase'
};

const cardTextStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  lineHeight: '1.5',
  color: 'var(--color-text-secondary)',
  marginBottom: '1.5rem'
};

const metricBoxStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  borderLeft: '2px solid var(--color-accent)',
  paddingLeft: '10px',
  marginBottom: '1.75rem',
  marginTop: 'auto'
};

const metricNumStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '1.15rem',
  fontWeight: '800',
  lineHeight: '1',
  color: 'var(--color-text-primary)'
};

const metricLabelStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.55rem',
  fontWeight: '700',
  color: 'var(--color-text-secondary)',
  letterSpacing: '0.04em',
  textTransform: 'uppercase'
};

const cardActionRowStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderTop: '1px solid var(--color-border)',
  paddingTop: '1.25rem',
  width: '100%'
};

const cardActionLinkStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.675rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: 'var(--color-text-primary)'
};

const cardCategoryTagStyles = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.55rem',
  fontWeight: '700',
  letterSpacing: '0.04em',
  color: 'var(--color-accent)'
};
