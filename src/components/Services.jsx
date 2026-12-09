import { useRef } from 'react';
import { FiServer, FiLayout, FiCpu, FiSmartphone } from 'react-icons/fi';
import { services } from '../data/services';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './SectionHead';
import './Services.css';

const icons = { backend: FiServer, web: FiLayout, ai: FiCpu, mobile: FiSmartphone };

export default function Services() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="section services" id="services" ref={root} aria-labelledby="services-title">
      <div className="container">
        <SectionHead index="02" label="Services" title="What I deliver, and how it helps the business." id="services-title">
          Backend-first, full-stack development for products and internal tools. Every engagement ends with software your team can run, understand and extend.
        </SectionHead>

        <ul className="service-grid">
          {services.map((s) => {
            const Icon = icons[s.id];
            return (
              <li key={s.id} className="service" data-reveal>
                <div className="service-icon" aria-hidden="true"><Icon /></div>
                <h3>{s.title}</h3>
                <p className="service-summary">{s.summary}</p>
                <ul className="service-list">
                  {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <p className="service-proof"><span>Proof</span>{s.proof}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
