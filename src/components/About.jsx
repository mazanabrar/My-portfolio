import { useRef } from 'react';
import { profile } from '../data/profile';
import { process } from '../data/services';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './SectionHead';
import './About.css';

export default function About() {
  const root = useRef(null);
  useReveal(root);

  // Progress line drawing through the process steps as you scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.process-line-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.process', start: 'top 75%', end: 'bottom 60%', scrub: 0.4 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="section about" id="about" ref={root} aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-intro">
          <SectionHead index="03" label="About" title="A developer who starts with the workflow, not the framework." id="about-title" />
          <div className="about-copy" data-reveal>
            <p className="about-motto">“{profile.motto}”</p>
            <p>
              I’m {profile.name}, a full-stack developer based in Pakistan working with clients remotely. Most of my work sits on the
              backend: Laravel and PHP services, REST APIs, data models in PostgreSQL or MySQL, and the React interfaces people use
              every day.
            </p>
            <p>
              I care about what happens after launch. On the Preventive Maintenance System, the real lessons came from staff using it.
              I fixed the reports they relied on, simplified dashboard elements that confused them, and suggested clearer workflow steps.
            </p>
            <p>
              I’m increasingly focused on practical AI: assistants that answer questions about a business’s own data, and automations that
              remove repetitive work. I build these as prototypes first, so their value and their limits are clear before anyone depends on them.
            </p>
          </div>
        </div>

        <div className="process">
          <h3 className="process-title" data-reveal>How I work</h3>
          <div className="process-line" aria-hidden="true"><span className="process-line-fill" /></div>
          <ol className="process-list">
            {process.map((s) => (
              <li key={s.step} className="process-step" data-reveal>
                <span className="ps-num" aria-hidden="true">{s.step}</span>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
