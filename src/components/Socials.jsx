import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { profile } from '../data/profile';

const icons = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, Facebook: FaFacebookF, X: FaXTwitter };

export default function Socials({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {profile.socials.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
