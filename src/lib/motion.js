import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip);
gsap.defaults({ ease: 'power3.out', duration: 0.8 });

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Lenis instance shared across the app (null when reduced motion is on) ---
let lenisInstance = null;
export const setLenis = (l) => { lenisInstance = l; };
export const getLenis = () => lenisInstance;

/** Pause/resume page scrolling (used by dialogs and the mobile menu). */
export function lockScroll(locked) {
  document.documentElement.classList.toggle('scroll-locked', locked);
  if (lenisInstance) (locked ? lenisInstance.stop() : lenisInstance.start());
}

/** Scroll to an in-page anchor, using Lenis when available, then move focus for keyboard/screen-reader users. */
export function scrollToHash(hash) {
  const target = hash === '#top' ? document.body : document.querySelector(hash);
  if (!target) return;
  const focusTarget = () => {
    const el = hash === '#top' ? document.getElementById('main') : target;
    if (!el) return;
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
  if (lenisInstance) {
    lenisInstance.scrollTo(hash === '#top' ? 0 : target, { force: true, onComplete: focusTarget }); // Lenis honours html scroll-padding-top
  } else {
    if (hash === '#top') window.scrollTo({ top: 0 });
    else target.scrollIntoView();
    focusTarget();
  }
  history.replaceState(null, '', hash === '#top' ? location.pathname : hash);
}

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
