import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from '../lib/motion';

/**
 * Scroll-triggered reveals inside a section.
 *  - [data-split]  : headings revealed line by line (masked SplitText)
 *  - [data-reveal] : blocks faded/lifted in, batched for natural stagger
 * Nothing is hidden when the user prefers reduced motion.
 */
export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = scope.current;
        if (!root) return;

        root.querySelectorAll('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 0.9,
                ease: 'power4.out',
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          });
        });

        const blocks = root.querySelectorAll('[data-reveal]');
        if (blocks.length) {
          gsap.set(blocks, { autoAlpha: 0, y: 28 });
          ScrollTrigger.batch(blocks, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, overwrite: true }),
          });
        }
      });
      return () => mm.revert();
    },
    { scope },
  );
}
