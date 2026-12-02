import { motion } from 'framer-motion';
import './Services.css';

const services = [
  {
    tag: 'Core specialty',
    title: 'AI Ordering & Operations for Restaurants',
    desc: 'Software for restaurants, cafés and cloud kitchens: guests order by QR, touch or voice, orders flow straight to a live kitchen screen, and owners get analytics plus an AI assistant that answers questions about their business.',
    points: ['QR, touch & voice ordering', 'Live Kitchen Display (KDS) & KOT', 'Menu, modifiers & stock control', 'Sales analytics + AI operations agent'],
    note: 'See the JARVIS prototype and EMBER restaurant concept below.',
    featured: true,
  },
  {
    tag: 'Web',
    title: 'Websites, SaaS & Dashboards',
    desc: 'Premium business websites, multi-user platforms, admin panels and internal tools built around how your business actually works.',
    points: ['React front-ends', 'Laravel / FastAPI APIs', 'Role-based access', 'PostgreSQL data models'],
    note: 'See OBSIDIAN (live demo) and the Preventive Maintenance portal.',
  },
  {
    tag: 'Mobile',
    title: 'Flutter Mobile Apps',
    desc: 'One codebase for iOS and Android: ordering apps, loyalty apps and companion apps for your platform.',
    points: ['iOS + Android from one codebase', 'Firebase / Supabase backends', 'REST API integrations', 'Play Store releases'],
    note: 'See CEFRise and the DRS & DVS apps.',
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <motion.div
        className="services-container"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
      >
        <p className="eyebrow">Built by Mazan · Services</p>
        <h2 className="services-headline">What I can build for you</h2>
        <p className="services-intro">
          I specialise in AI-powered ordering and operations software for restaurants, and I also build websites, SaaS platforms and mobile apps end to end.
        </p>

        <div className="services-grid">
          {services.map((s) => (
            <motion.article
              key={s.title}
              className={`service-card${s.featured ? ' service-featured' : ''}`}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <span className="service-tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <small className="service-note">{s.note}</small>
            </motion.article>
          ))}
        </div>

        <div className="services-cta">
          <a className="services-btn primary" href="#contact">Discuss your project →</a>
          <a className="services-btn" href="https://www.upwork.com/freelancers/~01cc29ecae562b6fbd" target="_blank" rel="noopener noreferrer">Hire me on Upwork ↗</a>
          <a className="services-btn" href="https://www.fiverr.com/mazan8056" target="_blank" rel="noopener noreferrer">Hire me on Fiverr ↗</a>
          <a className="services-btn" href="https://www.instagram.com/builtbymazan/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        </div>
      </motion.div>
    </section>
  );
}
