import { useRef } from 'react';
import { skillGroups } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './SectionHead';
import './Stack.css';

export default function Stack() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="section stack" id="stack" ref={root} aria-labelledby="stack-title">
      <div className="container">
        <SectionHead index="04" label="Stack" title="Tools chosen for the product, grouped by what they do." id="stack-title">
          No skill bars or percentages. Each group lists the projects where I have actually used it.
        </SectionHead>

        <ul className="stack-grid">
          {skillGroups.map((g, i) => (
            <li key={g.id} className="stack-group" data-reveal>
              <div className="sg-head">
                <span className="sg-idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
              </div>
              <ul className="sg-items" aria-label={`${g.title} skills`}>
                {g.items.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="sg-used"><span>Used in</span> {g.usedIn}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
