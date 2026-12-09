import { FiArrowUp } from 'react-icons/fi';
import { navLinks, profile, socials } from '../data/profile';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const footerSocials = socials.filter((s) => ['linkedin', 'github', 'upwork', 'instagram'].includes(s.id));

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{profile.brand}</p>
          <p className="footer-tag">{profile.name}: {profile.role}. {profile.location}.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            {navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>

        <ul className="footer-links" aria-label="Profiles">
          {footerSocials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container footer-base">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <a className="to-top" href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
