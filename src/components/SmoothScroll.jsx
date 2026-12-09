import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, setLenis, prefersReducedMotion, scrollToHash } from '../lib/motion';

/**
 * Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Disabled entirely for users who prefer reduced motion (native scrolling is used).
 * Also intercepts in-page anchor clicks so offset + focus management are consistent.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let lenis = null;
    let tick = null;

    if (!prefersReducedMotion()) {
      lenis = new Lenis({ autoRaf: false, duration: 1.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    }

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (hash.length < 2) return;
      if (hash !== '#top' && !document.querySelector(hash)) return;
      e.preventDefault();
      // If a menu/dialog is closing, wait until it has released the scroll lock;
      // otherwise Lenis' start() would cancel the scroll we are about to begin.
      let tries = 0;
      const run = () => {
        if (document.documentElement.classList.contains('scroll-locked') && tries++ < 30) {
          requestAnimationFrame(run);
          return;
        }
        scrollToHash(hash);
      };
      run();
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
