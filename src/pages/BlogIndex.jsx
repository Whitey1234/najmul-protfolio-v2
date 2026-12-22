import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { posts } from '../data/blog';
import { formatDate } from './Home';

export default function BlogIndex() {
  useEffect(() => {
    document.title = 'Blog | Najmul Hassan Siyam';
    return () => {
      document.title = 'Najmul Hassan Siyam | Full Stack Developer';
    };
  }, []);

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="detail" aria-labelledby="blog-index-title">
      <div className="wrap">
        <Link to="/" className="back">
          <FiArrowLeft aria-hidden="true" /> Home
        </Link>
        <header className="detail__head">
          <h1 id="blog-index-title">Blog</h1>
          <p className="detail__summary">
            Real stories from building my projects: what broke, how I found out, and what I do differently now.
          </p>
        </header>
        <ul className="blog-list">
          {sorted.map((p) => (
            <li key={p.slug} className="blog-list__item">
              <p className="post-card__meta">
                {p.category} · <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readMinutes} min read
              </p>
              <h2>
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="blog-list__excerpt">{p.excerpt}</p>
              <span className="blog-list__more" aria-hidden="true">
                Read the story
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
