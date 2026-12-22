import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi';
import { getProject, projects } from '../data/projects';
import NotFound from './NotFound';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) document.title = `${project.name} | Najmul Hassan Siyam`;
    return () => {
      document.title = 'Najmul Hassan Siyam | Full Stack Developer';
    };
  }, [project]);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="detail">
      <div className="wrap">
        <Link to="/#projects" className="back">
          <FiArrowLeft aria-hidden="true" /> All projects
        </Link>
        <header className="detail__head">
          <h1>{project.name}</h1>
          <p className="detail__summary">{project.summary}</p>
          <div className="detail__actions">
            <a className="btn btn--primary" href={project.live} target="_blank" rel="noopener noreferrer">
              <FiExternalLink aria-hidden="true" /> Open live site
            </a>
            {project.githubClient ? (
              <a className="btn btn--ghost" href={project.githubClient} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden="true" /> Client repository
              </a>
            ) : (
              <span className="detail__private">Client repository is private. Ask me for access.</span>
            )}
          </div>
        </header>
      </div>

      <div className="detail__media">
        <img src={project.image} alt={`${project.name} on desktop, tablet and phone`} />
      </div>

      <div className="wrap detail__body">
        <section aria-labelledby="d-about">
          <h2 id="d-about">About the project</h2>
          <p>{project.description}</p>
        </section>

        <section aria-labelledby="d-stack">
          <h2 id="d-stack">Main technology stack</h2>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        {project.gallery && (
          <section aria-labelledby="d-gallery">
            <h2 id="d-gallery">Application screenshots</h2>
            <div className="project-gallery">
              {project.gallery.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <figcaption>{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.demo && (
          <section aria-labelledby="d-demo">
            <h2 id="d-demo">Demo logins</h2>
            <table className="demo">
              <thead>
                <tr>
                  <th scope="col">Role</th>
                  <th scope="col">Email</th>
                  <th scope="col">Password</th>
                </tr>
              </thead>
              <tbody>
                {project.demo.map((d) => (
                  <tr key={d.role}>
                    <td>{d.role}</td>
                    <td>{d.email}</td>
                    <td>{d.password}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        <section aria-labelledby="d-challenges">
          <h2 id="d-challenges">Challenges I faced</h2>
          <ul className="list">
            {project.challenges.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="d-future">
          <h2 id="d-future">Improvements and future plans</h2>
          <ul className="list">
            {project.future.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <Link to={`/projects/${next.slug}`} className="next">
          <span>Next project</span>
          <strong>{next.name}</strong>
        </Link>
      </div>
    </article>
  );
}
