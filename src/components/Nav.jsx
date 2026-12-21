import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../data/profile';
import CodeName from './CodeName';

export const sections = [
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'problems', label: 'Pick a problem', to: '/#problems' },
  { id: 'education', label: 'Education', to: '/#education' },
  { id: 'blog', label: 'Blog', to: '/blog' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label="Najmul Hassan Siyam, home">
          <CodeName text={profile.firstName} />
        </Link>

        <nav aria-label="Sections" className="nav__links">
          {sections.map((s) => (
            <Link key={s.id} to={s.to}>
              {s.label}
            </Link>
          ))}
        </nav>

        <a className="btn btn--small btn--light nav__resume" href={profile.resumeUrl} target="_blank" rel="noopener">
          Resume
        </a>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="nav__mobile" aria-label="Sections">
          {sections.map((s) => (
            <Link key={s.id} to={s.to}>
              {s.label}
            </Link>
          ))}
          <a href={profile.resumeUrl} download>
            Download resume
          </a>
        </nav>
      )}
    </header>
  );
}
