import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { getPost, posts } from '../data/blog';
import { formatDate } from './Home';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    if (post) document.title = `${post.title} | Najmul Hassan Siyam`;
    return () => {
      document.title = 'Najmul Hassan Siyam | Full Stack Developer';
    };
  }, [post]);

  if (!post) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);

  return (
    <article className="detail">
      <div className="wrap wrap--narrow">
        <Link to="/blog" className="back">
          <FiArrowLeft aria-hidden="true" /> All posts
        </Link>
        <header className="detail__head">
          <p className="post-card__meta">
            {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMinutes} min read
          </p>
          <h1>{post.title}</h1>
        </header>
        {post.image && <img className="blog-post__image" src={post.image} alt={post.imageAlt} />}
        <div className="prose prose--article">
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {other && (
          <Link to={`/blog/${other.slug}`} className="next">
            <span>Read next</span>
            <strong>{other.title}</strong>
          </Link>
        )}
      </div>
    </article>
  );
}
