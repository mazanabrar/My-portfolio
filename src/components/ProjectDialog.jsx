import { useEffect, useRef } from 'react';
import { FiX, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { STATUS } from '../data/projects';
import { profile } from '../data/profile';
import { lockScroll } from '../lib/motion';
import './ProjectDialog.css';

/**
 * Case-study panel built on the native <dialog> element:
 * modal focus containment, Escape to close, background made inert by the browser,
 * focus returned to the opener on close. Arrow keys / buttons move between projects.
 */
export default function ProjectDialog({ projects, index, onNavigate, onClose }) {
  const dialog = useRef(null);
  const body = useRef(null);
  const closeBtn = useRef(null);
  const opener = useRef(typeof document !== 'undefined' ? document.activeElement : null);
  const p = projects[index];
  const status = STATUS[p.status];
  const hasPrev = index > 0;
  const hasNext = index < projects.length - 1;

  useEffect(() => {
    const d = dialog.current;
    const openerEl = opener.current;
    d.showModal();
    closeBtn.current?.focus();
    lockScroll(true);
    return () => {
      lockScroll(false);
      if (d.open) d.close();
      openerEl?.focus?.({ preventScroll: true });
    };
  }, []);

  // Reset scroll position when switching projects
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [index]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' && hasPrev) onNavigate(index - 1);
    if (e.key === 'ArrowRight' && hasNext) onNavigate(index + 1);
  };

  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      data-lenis-prevent
      aria-labelledby="case-dialog-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}
      onKeyDown={onKeyDown}
    >
      <div className="cd-panel">
        <div className="cd-topbar">
          <span className="cd-count" aria-live="polite">
            Case study {index + 1} / {projects.length}
          </span>
          <div className="cd-nav">
            <button type="button" className="icon-btn" onClick={() => hasPrev && onNavigate(index - 1)} aria-disabled={!hasPrev} aria-label="Previous project">
              <FiArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" onClick={() => hasNext && onNavigate(index + 1)} aria-disabled={!hasNext} aria-label="Next project">
              <FiArrowRight aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close case study" ref={closeBtn}>
              <FiX aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cd-body" ref={body} key={p.id}>
          <figure className="cd-media">
            <img src={p.img.src} width={p.img.width} height={p.img.height} alt={`${p.name}: project visual`} decoding="async" />
          </figure>

          <div className="cd-head">
            <span className="status" data-tone={status.tone}>{status.label}</span>
            <h2 id="case-dialog-title">{p.name}</h2>
            <p className="cd-summary">{p.summary}</p>
          </div>

          <dl className="cd-facts">
            <div><dt>My role</dt><dd>{p.role}</dd></div>
            <div><dt>Type</dt><dd>{p.kind}</dd></div>
            <div><dt>Status</dt><dd>{status.label}</dd></div>
          </dl>

          <div className="cd-section">
            <h3>The problem</h3>
            <p>{p.problem}</p>
          </div>
          <div className="cd-section">
            <h3>What I built</h3>
            <p>{p.solution}</p>
          </div>
          <div className="cd-section">
            <h3>Key functionality</h3>
            <ul className="cd-features">
              {p.features.map((f) => (
                <li key={f}><FiCheck aria-hidden="true" />{f}</li>
              ))}
            </ul>
          </div>
          <div className="cd-section">
            <h3>Technology</h3>
            <ul className="cd-tech">
              {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>

          <p className="cd-note"><strong>Status note.</strong> {p.note}</p>

          <div className="cd-actions">
            {p.links.map((l) => (
              <a key={l.href} className="btn btn-primary" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <FiArrowUpRight aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
            <a
              className={`btn ${p.links.length ? 'btn-ghost' : 'btn-primary'}`}
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry: similar to ${p.name}`)}`}
            >
              Discuss a similar project
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
