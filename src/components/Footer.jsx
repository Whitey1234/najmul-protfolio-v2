import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { sections } from './Nav';
import Socials from './Socials';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <p className="footer__name">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="footer__line">
            {profile.designation}
          </p>
          <a className="footer__mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <nav aria-label="Footer" className="footer__links">
          {sections.map((s) => (
            <Link key={s.id} to={s.to}>
              {s.label}
            </Link>
          ))}
        </nav>
        <Socials />
      </div>
      <p className="wrap footer__copy">© {new Date().getFullYear()} Najmul Hassan Siyam</p>
    </footer>
  );
}
