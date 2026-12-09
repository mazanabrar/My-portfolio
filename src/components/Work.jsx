import { Component, lazy, Suspense, useRef, useState } from 'react';
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi';
import { projects, projectFilters, STATUS } from '../data/projects';
import { gsap, Flip, ScrollTrigger, useGSAP, MOTION_OK, FINE_POINTER } from '../lib/motion';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './SectionHead';
import './Work.css';

// If a new deploy replaced the hashed chunk while this tab was open, reload once
// to pick up the new build instead of crashing the whole page.
const ProjectDialog = lazy(() =>
  import('./ProjectDialog')
    .then((m) => { sessionStorage.removeItem('bbm-chunk-reload'); return m; })
    .catch((err) => {
    if (!sessionStorage.getItem('bbm-chunk-reload')) {
      sessionStorage.setItem('bbm-chunk-reload', '1');
      window.location.reload();
      return new Promise(() => {});
    }
    throw err;
  }),
);

/** Keeps a failed dialog load from taking down the whole page. */
class DialogBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Work() {
  const root = useRef(null);
  const grid = useRef(null);
  const flipState = useRef(null);
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(-1);

  useReveal(root);

  const isVisible = (p) => filter === 'all' || p.category === filter;
  const visibleProjects = projects.filter(isVisible);

  const changeFilter = (id) => {
    if (id === filter) return;
    flipState.current = Flip.getState(grid.current.querySelectorAll('.case-card'));
    setFilter(id);
  };

  // Animate layout changes after the filter re-renders
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        absolute: true,
        nested: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.5, delay: 0.15 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.96, duration: 0.3 }),
        // Layout changed: recalculate scroll-trigger positions for reveals/parallax below.
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { dependencies: [filter], scope: grid },
  );

  // Subtle image parallax inside each card (desktop, motion allowed)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER} and (min-width: 960px)`, () => {
        gsap.utils.toArray('.case-media img', grid.current).forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: img.closest('.case-media'), start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: grid },
  );

  const openProject = (id) => setOpenIndex(visibleProjects.findIndex((p) => p.id === id));

  return (
    <section className="section work" id="work" ref={root} aria-labelledby="work-title">
      <div className="container">
        <SectionHead index="01" label="Selected work" title="Software in real use, prototypes and concepts — clearly labelled." id="work-title">
          Every project states its real status. Production systems, released apps, prototypes and self-initiated concepts are never presented as something they are not.
        </SectionHead>

        <div className="work-toolbar" data-reveal>
          <div className="filter-bar" role="group" aria-label="Filter projects">
            {projectFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="filter-chip"
                aria-pressed={filter === f.id}
                onClick={() => changeFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="work-count" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length}
          </p>
        </div>

        <ul className="case-grid" ref={grid}>
          {projects.map((p, i) => {
            const status = STATUS[p.status];
            const hidden = !isVisible(p);
            return (
              <li key={p.id} className="case-card" data-flip-id={p.id} hidden={hidden} data-reveal>
                <article aria-labelledby={`case-${p.id}`}>
                  <div className="case-media">
                    <img
                      src={p.img.src}
                      width={p.img.width}
                      height={p.img.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="case-body">
                    <div className="case-meta">
                      <span className="status" data-tone={status.tone}>{status.label}</span>
                      <span className="case-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="case-kind">{p.kind}</p>
                    <h3 id={`case-${p.id}`}>
                      <button type="button" className="case-open" onClick={() => openProject(p.id)}>
                        {p.name}
                      </button>
                    </h3>
                    <p className="case-summary">{p.summary}</p>
                    <ul className="case-tech" aria-label="Technology">
                      {p.tech.slice(0, 5).map((t) => <li key={t} className="chip">{t}</li>)}
                    </ul>
                    <div className="case-actions">
                      <span className="text-link" aria-hidden="true">
                        Read case study <FiArrowRight />
                      </span>
                      {p.links.map((l) => (
                        <a key={l.href} className="text-link case-ext" href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label} <FiArrowUpRight aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      {openIndex > -1 && (
        <DialogBoundary onError={() => setOpenIndex(-1)}>
        <Suspense fallback={null}>
          <ProjectDialog
            projects={visibleProjects}
            index={openIndex}
            onNavigate={setOpenIndex}
            onClose={() => setOpenIndex(-1)}
          />
        </Suspense>
        </DialogBoundary>
      )}
    </section>
  );
}
