import { useRef, useState } from 'react';
import { FiArrowUpRight, FiMail, FiCopy, FiCheck, FiSend } from 'react-icons/fi';
import { profile, socials } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import SectionHead from './SectionHead';
import './Contact.css';

// EmailJS IDs come from environment variables (see .env.example). The public key is
// designed to be exposed in the browser, but keeping it in env makes rotation easy.
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const projectTypes = [
  'Backend / API development',
  'Business web application',
  'AI feature or automation',
  'Flutter mobile app',
  'Website',
  'Something else',
];

export default function Contact() {
  const root = useRef(null);
  const form = useRef(null);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable: the mailto link still works */ }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(form.current);
    if (data.get('company_website')) { // honeypot: silently accept bots
      setStatus({ state: 'success', message: 'Thanks! Your message has been sent.' });
      return;
    }
    if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
      setStatus({ state: 'error', message: `The form is temporarily unavailable. Please email me directly at ${profile.email}.` });
      return;
    }

    setStatus({ state: 'sending', message: 'Sending your message…' });
    const type = data.get('project_type');
    const params = {
      name: data.get('name').trim(),
      email: data.get('email').trim(),
      message: `${type ? `Project type: ${type}\n\n` : ''}${data.get('message').trim()}`,
    };

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, { publicKey: EMAILJS.publicKey });
      form.current.reset();
      setStatus({ state: 'success', message: 'Thanks! Your message has been sent. I usually reply within one working day.' });
    } catch {
      setStatus({ state: 'error', message: `Sorry, the message could not be sent. Please try again or email ${profile.email}.` });
    }
  };

  const sending = status.state === 'sending';

  return (
    <section className="section contact" id="contact" ref={root} aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <SectionHead index="05" label="Contact" title="Have a workflow that needs better software?" id="contact-title">
            Tell me what you are building, what is slowing your team down, and your timeline. You will get a straight answer on whether I am the right fit.
          </SectionHead>

          <div className="contact-direct" data-reveal>
            <p className="cd-label">Email me directly</p>
            <div className="email-row">
              <a className="email-link" href={`mailto:${profile.email}`}>
                <FiMail aria-hidden="true" /> {profile.email}
              </a>
              <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              </button>
              <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
            </div>
            <p className="cd-label">Call / WhatsApp</p>
            <a className="phone-link" href={profile.phone.href}>{profile.phone.display}</a>
          </div>

          <ul className="social-list" data-reveal aria-label="Other ways to reach me">
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <FiArrowUpRight aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form ref={form} className="contact-form" onSubmit={onSubmit} data-reveal>
          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={100} />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={150} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cf-type">What do you need? <span className="optional">(optional)</span></label>
            <select id="cf-type" name="project_type" defaultValue="">
              <option value="">Choose a project type</option>
              {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cf-message">Project details</label>
            <textarea
              id="cf-message"
              name="message"
              rows={5}
              required
              minLength={10}
              maxLength={4000}
              aria-describedby="cf-message-hint"
            />
            <p id="cf-message-hint" className="field-hint">What it should do, who will use it, and any deadline.</p>
          </div>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="cf-website">Leave this empty</label>
            <input id="cf-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" className="btn btn-primary submit-btn" disabled={sending}>
            {sending ? 'Sending…' : 'Send message'} <FiSend aria-hidden="true" />
          </button>
          <p className={`form-status is-${status.state}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
