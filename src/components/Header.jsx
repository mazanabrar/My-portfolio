import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from 'react-icons/fi';
import { navLinks, profile } from '../data/profile';
import { gsap, useGSAP, lockScroll, MOTION_OK } from '../lib/motion';
import './Header.css';

const THEME_KEY = 'bbm-theme';

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark',
  );
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f7fb' : '#05070d');
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Header() {
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef(null);
  const panel = useRef(null);
  const progress = useRef(null);
  const restoreFocus = useRef(true);
  const closeFromLink = () => { restoreFocus.current = false; setOpen(false); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape / resize to desktop, return focus.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    restoreFocus.current = true;
    const first = panel.current?.querySelector('a');
    first?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 960px)');
    const onMq = (e) => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    const btn = menuBtn.current;
    return () => {
      lockScroll(false);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
      if (restoreFocus.current) btn?.focus({ preventScroll: true });
    };
  }, [open]);

  // Scroll progress bar
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(progress.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
    });
    return () => mm.revert();
  });

  return (
    <>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label={`${profile.brand}, back to top`}>
            <span className="brand-mark" aria-hidden="true">M</span>
            <span className="brand-name">{profile.brand}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={active === l.href.slice(1) ? 'true' : undefined}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>
            <a className="btn btn-primary btn-sm header-cta" href="#contact">
              Start a project <FiArrowUpRight aria-hidden="true" />
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="mobile-menu" ref={panel} hidden={!open} data-lenis-prevent>
          <nav aria-label="Mobile">
            <ul>
              {navLinks.map((l, i) => (
                <li key={l.href} style={{ '--i': i }}>
                  <a href={l.href} onClick={closeFromLink}>
                    <span className="mm-idx">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu-foot">
            <a className="btn btn-primary" href="#contact" onClick={closeFromLink}>Start a project</a>
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
      </header>
    </>
  );
}
