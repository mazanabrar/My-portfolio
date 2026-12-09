import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, FINE_POINTER } from '../lib/motion';

/** Subtle magnetic pull toward the cursor. Only on fine pointers and when motion is allowed. */
export default function Magnetic({ children, strength = 0.25, className = '' }) {
  const ref = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
      const el = ref.current;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
    return () => mm.revert();
  }, { scope: ref });

  return <span ref={ref} className={`magnetic ${className}`} style={{ display: 'inline-flex' }}>{children}</span>;
}
