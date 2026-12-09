import { useRef } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profile';
import { gsap, SplitText, useGSAP, MOTION_OK, FINE_POINTER } from '../lib/motion';
import Magnetic from './Magnetic';
import './Hero.css';

const proof = [
  { label: 'In production', text: 'Maintenance & compliance portal used by departmental staff' },
  { label: 'Released', text: 'Flutter app (DVS) published on Google Play' },
  { label: 'Core stack', text: 'Laravel · PHP · React · REST APIs · AI' },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q('.hero-title')[0], { type: 'lines', mask: 'lines', linesClass: 'split-line' });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.from(q('.hero-status, .hero-kicker'), { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.08 })
          .from(split.lines, { yPercent: 105, duration: 1, stagger: 0.09 }, '-=0.45')
          .from(q('.hero-lead, .hero-actions'), { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.6')
          .from(q('.hero-proof li'), { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.07 }, '-=0.5')
          .from(q('.portrait-media'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.out' }, 0.25)
          .from(q('.portrait-img'), { scale: 1.12, duration: 1.6, ease: 'expo.out' }, 0.25)
          .from(q('.arc'), { autoAlpha: 0, scale: 0.94, duration: 1, stagger: 0.1 }, 0.7)
          .from(q('.portrait-tag'), { y: 12, autoAlpha: 0, duration: 0.6 }, 1);

        // Gentle parallax as the hero scrolls away
        gsap.to(q('.portrait'), {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to(q('.hero-bg'), {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });

      // Cursor spotlight (desktop only)
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const el = root.current;
        const spot = el.querySelector('.hero-spotlight');
        const xTo = gsap.quickTo(spot, 'x', { duration: 0.9, ease: 'power3.out' });
        const yTo = gsap.quickTo(spot, 'y', { duration: 0.9, ease: 'power3.out' });
        const move = (e) => {
          const r = el.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        };
        gsap.set(spot, { autoAlpha: 1, x: el.clientWidth * 0.7, y: el.clientHeight * 0.35 });
        el.addEventListener('pointermove', move);
        return () => el.removeEventListener('pointermove', move);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-status"><span className="pulse" aria-hidden="true" />Available for remote projects</p>
          <p className="hero-kicker">
            {profile.name} <span aria-hidden="true">·</span> {profile.role}
          </p>
          <h1 className="hero-title" id="hero-title">
            Reliable business software, from the database to the&nbsp;interface.
          </h1>
          <p className="hero-lead">
            I build <strong>Laravel &amp; PHP backends</strong>, <strong>REST APIs</strong> and <strong>React applications</strong>, and add
            AI where it genuinely saves time. I work with teams that have outgrown spreadsheets, manual steps and tools that don’t talk to each other.
          </p>
          <div className="hero-actions">
            <Magnetic>
              <a className="btn btn-primary" href="#work">View selected work <FiArrowRight aria-hidden="true" /></a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#contact">Start a project <FiArrowUpRight aria-hidden="true" /></a>
            </Magnetic>
          </div>
          <ul className="hero-proof" aria-label="Highlights">
            {proof.map((p) => (
              <li key={p.label}>
                <span className="hp-label">{p.label}</span>
                <span className="hp-text">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="portrait">
          <div className="portrait-frame">
            <span className="arc arc-a" aria-hidden="true" />
            <span className="arc arc-b" aria-hidden="true" />
            <div className="portrait-media">
              <img
                className="portrait-img"
                src={profile.photo.src}
                width={profile.photo.width}
                height={profile.photo.height}
                alt={`Portrait of ${profile.name}`}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <p className="portrait-tag">
              <span className="mono">Based in</span> Pakistan · remote worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
