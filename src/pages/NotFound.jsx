import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="detail">
      <div className="wrap wrap--narrow">
        <h1>This page does not exist</h1>
        <p className="detail__summary">The link may be old or mistyped.</p>
        <Link className="btn btn--primary" to="/">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
