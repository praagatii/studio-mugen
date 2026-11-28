import React from 'react';
import { MetalFx } from 'metal-fx';

const masonryColumns = [
  ['/media/shin.jpg', '/media/hahah.jpg'],
  ['/media/sriranga.jpg', '/media/neorutam.jpg', '/media/rutam.jpg'],
];

function projectColumns(project) {
  if (!project?.gallery?.length) return masonryColumns;
  const columns = [[], []];
  project.gallery.forEach((src, i) => columns[i % 2].push(src));
  return columns;
}

export default function ProjectDetail({ project, onBack }) {
  if (!project) return null;
  const title = (project.title || project.alt || '').split('\n');
  const columns = projectColumns(project);

  return (
    <div className="project-detail">
      <style>{`
        @keyframes expandIn {
          from { opacity: 0; transform: translateY(30px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .project-detail > header {
          height: 100vh;
          height: 100svh;
        }
        .project-detail .slider-meta {
          margin-top: calc(-9vh - 7.1375rem);
        }
        .project-detail .mfx-visit-mobile-wrap {
          display: none;
        }
        .mfx-visit.metal-fx-root {
          background: transparent !important;
        }
        .overlay-visit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          white-space: nowrap;
          font-family: var(--font-body);
          font-size: var(--type-label);
          font-weight: 600;
          letter-spacing: 0.22em;
          line-height: 1.75;
          text-transform: uppercase;
          color: #F2EEE7;
          text-decoration: none;
          padding: 0.7rem 1.4rem;
          background: transparent;
          border: none;
          border-radius: 999px;
          transition: background 0.3s ease;
        }
        .overlay-visit:hover {
          background: rgba(242, 238, 231, 0.08);
        }
        @media (max-width: 720px) {
          .project-detail-header-content {
            padding-bottom: max(5vh, env(safe-area-inset-bottom)) !important;
          }
          .project-detail .mfx-visit-mobile-wrap {
            display: flex !important;
          }
          .project-detail .mfx-visit-desktop {
            display: none !important;
          }
          .project-detail .slider-meta {
            top: 0 !important;
            margin-top: calc(1.2rem - max(5vh, env(safe-area-inset-bottom))) !important;
            justify-content: flex-start !important;
          }
          .project-detail .project-detail-meta-inner {
            width: 100% !important;
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: flex-start !important;
          }
          .project-detail .project-detail-meta-row {
            width: 100% !important;
            justify-content: space-between !important;
            align-items: flex-start !important;
            gap: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .mfx-expand-section {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 6vh max(8vw, env(safe-area-inset-right)) max(12vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left)) !important;
          }
          .mfx-expand-body {
            position: static !important;
          }
          .mfx-masonry {
            margin-top: 1rem;
          }
          .mfx-masonry > div {
            grid-template-columns: 1fr !important;
          }
          .mfx-masonry .mfx-masonry-col {
            margin-top: 0 !important;
          }
        }
      `}</style>

      <header style={{
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'flex-end', boxSizing: 'border-box',
      }}>
        <img src={project.src} alt={project.alt || ''} draggable={false}
          decoding="async" fetchpriority="high"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center', zIndex: 0,
          }} />
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 30%, transparent 55%, #000 100%)',
        }} />
        <div className="project-detail-header-content" style={{
          position: 'relative', zIndex: 2, width: '100%',
          padding: '0 max(8vw, env(safe-area-inset-right)) max(9vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left))', boxSizing: 'border-box',
        }}>
          <span style={{
            display: 'block', fontSize: 'var(--type-label)', fontWeight: 600,
            letterSpacing: '0.22em', lineHeight: 1.75, textTransform: 'uppercase',
            color: 'rgba(242,238,231,0.75)', margin: '0 0 1.2rem',
          }}>{project.category}</span>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 'var(--type-heading)', lineHeight: 1.05,
            letterSpacing: '0.01em', margin: 0, color: '#F2EEE7',
            animation: 'expandIn 0.5s 0.2s cubic-bezier(0.22, 1, 0.36, 1) both',
          }}>
            {title.map((line, i) => (
              <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>
            ))}
          </h1>
          <div className="mfx-visit-mobile-wrap" style={{ justifyContent: 'center', marginTop: '1.2rem' }}>
            <MetalFx className="mfx-visit" preset="gold" theme="dark" variant="button"
              strength={0.9} style={{ width: 'max-content' }}>
              <a className="overlay-visit" href={project.url || '#'}
                onClick={(e) => { if (!project.url) e.preventDefault(); }}
              >{project.urlLabel || 'Visit site'} &rarr;</a>
            </MetalFx>
          </div>
        </div>
      </header>

      <div className="slider-meta" style={{
        position: 'relative', top: '-1rem', zIndex: 2, display: 'flex',
        justifyContent: 'flex-end',
        padding: '0 max(8vw, env(safe-area-inset-right)) 0 max(8vw, env(safe-area-inset-left))',
      }}>
        <div className="project-detail-meta-inner" style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-end', gap: '1.5rem',
        }}>
          <MetalFx className="mfx-visit mfx-visit-desktop" preset="gold" theme="dark" variant="button"
            strength={0.9} style={{ width: '100%' }}>
            <a className="overlay-visit" href={project.url || '#'}
              onClick={(e) => { if (!project.url) e.preventDefault(); }}
            >{project.urlLabel || 'Visit site'} &rarr;</a>
          </MetalFx>
          <div className="project-detail-meta-row" style={{ display: 'flex', alignItems: 'flex-end', gap: '5vw' }}>
            {[
              { label: 'Year', value: project.year },
              { label: 'Role', value: project.role },
            ].map((item) => (
              <div key={item.label} className={`project-detail-meta-${item.label.toLowerCase()}`} style={{
                display: 'flex', flexDirection: 'column', gap: '0.3rem',
              }}>
                <span style={{
                  fontSize: 'var(--type-label)', fontWeight: 600,
                  letterSpacing: '0.22em', lineHeight: 1.75, textTransform: 'uppercase',
                  color: 'rgba(242,238,231,0.6)',
                }}>{item.label}</span>
                <span style={{
                  fontSize: 'var(--type-label)', fontWeight: 600,
                  letterSpacing: '0.22em', lineHeight: 1.75, textTransform: 'uppercase',
                  color: '#F2EEE7',
                }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mfx-expand-section" style={{
        position: 'relative', zIndex: 2, display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 2fr)',
        gap: '4vw', alignItems: 'start',
        padding: '10vh max(8vw, env(safe-area-inset-right)) max(18vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left))', boxSizing: 'border-box',
      }}>
        <div className="mfx-expand-body" style={{ maxWidth: '60ch', boxSizing: 'border-box', position: 'sticky', top: '14vh' }}>
          <p style={{
            fontSize: 'var(--type-body)', lineHeight: 1.75,
            fontWeight: 400, color: '#F2EEE7', margin: '0 0 3rem',
          }}>{project.lede}</p>
          {(project.text || []).map((para, i) => (
            <p key={i} style={{
              fontSize: 'var(--type-label)', fontWeight: 600,
              letterSpacing: '0.22em', lineHeight: 1.75, textTransform: 'uppercase',
              color: 'rgba(242,238,231,0.78)', margin: '0 0 1.5rem',
            }}>{para}</p>
          ))}
          <a href="/work.html" onClick={(e) => { e.preventDefault(); onBack(); }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              marginTop: '2rem', fontSize: 'var(--type-label)',
              fontWeight: 600, letterSpacing: '0.22em', lineHeight: 1.75, textTransform: 'uppercase',
              color: '#F2EEE7', textDecoration: 'none',
            }}
          >← Back to projects</a>
        </div>

        <div className="mfx-masonry">
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem',
            alignItems: 'start',
          }}>
            {columns.map((col, ci) => (
              <div key={ci} className="mfx-masonry-col" style={{
                display: 'flex', flexDirection: 'column', gap: '1.2rem',
                marginTop: ci === 1 ? '9vh' : 0,
              }}>
                {col.map((src, ii) => (
                  <img key={ii} src={src} alt="" draggable={false}
                    loading="lazy" decoding="async"
                    style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block', borderRadius: 4 }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
