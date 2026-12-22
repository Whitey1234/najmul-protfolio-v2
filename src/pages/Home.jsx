import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiDownload, FiEye, FiMail, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { projects, getProject } from '../data/projects';
import { posts } from '../data/blog';
import { problems } from '../data/skills';
import { skillGroups, orbitSkills } from '../data/skillGroups';
import Socials from '../components/Socials';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const usedIn = (skill) => {
  const match = skill.match ?? [skill.name];
  if (match === '*') return projects.length;
  return projects.filter((p) => p.stack.some((s) => match.includes(s))).length;
};

// Adds .is-visible to elements with .reveal when they scroll into view.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

const builds = ['web apps with Next.js', 'APIs with Node.js and FastAPI', 'mobile apps with Flutter', 'desktop apps with Electron'];

function RotatingLine() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % builds.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="hero__builds">
      I build{' '}
      <span className="hero__builds-word" key={i}>
        {builds[i]}
      </span>
      <span className="sr-only">: {builds.join(', ')}</span>
    </p>
  );
}

function Orbit() {
  return (
    <figure className="orbit" aria-label="Najmul Hassan Siyam">
      <div className="orbit__ring" aria-hidden="true">
        {orbitSkills.map((s, i) => {
          const Icon = s.icon;
          return (
            <span key={s.name} className="orbit__item" style={{ '--a': `${(360 / orbitSkills.length) * i}deg` }} title={s.name}>
              <span className="orbit__icon">
                <Icon style={{ color: s.color }} />
              </span>
            </span>
          );
        })}
      </div>
      <img src={profile.photo} alt="Najmul Hassan Siyam" width="423" height="423" className="orbit__photo" />
    </figure>
  );
}

function Hero() {
  const strip = projects.slice(0, 4);
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="hero__role">
            <span className="hero__status" aria-hidden="true" />
            {profile.designation}
          </p>
          <h1 id="hero-name" className="hero__name">
            <span>{profile.firstName}</span>
            <span>{profile.lastName}</span>
          </h1>
          <RotatingLine />
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={profile.resumeUrl} download>
              <FiDownload aria-hidden="true" /> Download resume
            </a>
            <a className="btn btn--ghost" href={profile.resumeUrl} target="_blank" rel="noopener">
              <FiEye aria-hidden="true" /> View resume
            </a>
          </div>
          <Socials />
        </div>
        <Orbit />
      </div>

      <div className="wrap">
        <ul className="hero__strip" aria-label="Recent projects">
          {strip.map((p, i) => (
            <li key={p.slug} className={p.slug === 'nhs-erp' ? 'hero__strip-item--nhs' : undefined} style={{ '--i': i }}>
              <Link to={`/projects/${p.slug}`}>
                <img src={p.image} alt="" loading="eager" />
                <span>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function VideoResume() {
  const { youtubeId, driveUrl } = profile.videoResume;
  const src = youtubeId ? `https://www.youtube-nocookie.com/embed/${youtubeId}` : driveUrl;
  if (!src) {
    return (
      <div className="video video--empty">
        <p>Video resume coming soon. It covers my role, my journey so far and what I am learning next.</p>
      </div>
    );
  }
  return (
    <div className="video">
      <iframe
        src={src}
        title="Video resume of Najmul Hassan Siyam"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="section__title">About me</h2>
        <div className="about">
          <div className="about__story prose">
            {profile.journey.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <h3>Work I enjoy</h3>
            <ul>
              {profile.enjoys.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
          <aside className="about__side">
            <h3 className="about__side-title">Video resume</h3>
            <VideoResume />
            <h3 className="about__side-title">Away from the keyboard</h3>
            <dl className="hobbies">
              {profile.hobbies.map((h) => (
                <div key={h.name}>
                  <dt>{h.name}</dt>
                  <dd>{h.note}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title" ref={ref}>
      <div className="wrap">
        <h2 id="skills-title" className="section__title">Skills</h2>
        <p className="section__lead">
          The tools I use across web, mobile and desktop. A number means the skill is used in that many of the projects below.
        </p>
        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.name} className="skills__group reveal">
              <h3>{g.name}</h3>
              {g.note && <p className="skills__note">{g.note}</p>}
              <ul>
                {g.skills.map((s) => {
                  const n = usedIn(s);
                  const Icon = s.icon;
                  return (
                    <li key={s.name} className="skill" style={{ '--c': s.color }}>
                      <Icon className="skill__icon" aria-hidden="true" />
                      <span className="skill__name">{s.name}</span>
                      {n > 0 && (
                        <span className="skill__count" title={`Used in ${n} projects`}>
                          {n}
                          <span className="sr-only"> projects</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// AI tools are listed but not counted as technologies.
const techCount = skillGroups.filter((g) => !g.note).reduce((n, g) => n + g.skills.length, 0);

// Counts from 0 up to `to` once the number scrolls into view.
function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setValue(to);
      return;
    }
    let frame;
    let done;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      // Makes sure the final number shows even where animation frames are paused.
      done = setTimeout(() => {
        cancelAnimationFrame(frame);
        setValue(to);
      }, 1400);
      let start = null;
      const tick = (now) => {
        if (start === null) start = now;
        const t = Math.min(Math.max((now - start) / 1200, 0), 1);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(done);
    };
  }, [to]);
  return (
    <span ref={ref} className="stat__value">
      {value}
      {suffix}
    </span>
  );
}

function Experience() {
  const ref = useReveal();
  return (
    <section id="experience" className="section" aria-labelledby="exp-title" ref={ref}>
      <div className="wrap">
        <h2 id="exp-title" className="section__title">Experience</h2>
        <dl className="stats">
          {profile.stats.map((s) => {
            const to = s.value === 'tech' ? techCount : s.value;
            return (
              <div key={s.label} className="stat reveal">
                <dt>{s.label}</dt>
                <dd>
                  <CountUp to={to} suffix={s.suffix} />
                </dd>
              </div>
            );
          })}
        </dl>
        {profile.experience.length > 0 && (
          <ol className="timeline exp-timeline">
            {profile.experience.map((x) => (
              <li key={x.role + x.period} className="reveal">
                <p className="timeline__when">{x.period}</p>
                <h3>{x.role}</h3>
                <p className="timeline__where">{x.org}</p>
                {x.overview && <p>{x.overview}</p>}
                <ul>
                  {x.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {x.stack && (
                  <ul className="chips exp-chips" aria-label="Stack">
                    {x.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
                {x.project && (
                  <p className="exp-project">
                    Associated project: <a href={x.project.href} target="_blank" rel="noreferrer">{x.project.name}</a>
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="section" aria-labelledby="projects-title" ref={ref}>
      <div className="wrap">
        <h2 id="projects-title" className="section__title">Projects</h2>
        <ul className="cards">
          {projects.map((p) => (
            <li key={p.slug} className={`card reveal${p.slug === 'nhs-erp' ? ' card--nhs-erp' : ''}`}>
              <div className="card__media">
                <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
              </div>
              <div className="card__body">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="card__stack">{p.stack.slice(0, 4).join(', ')}</p>
                <Link className="btn btn--ghost btn--small" to={`/projects/${p.slug}`}>
                  View details<span className="sr-only"> of {p.name}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PickAProblem() {
  const [active, setActive] = useState(problems[0].id);
  const problem = problems.find((p) => p.id === active);
  const project = getProject(problem.project);
  return (
    <section id="problems" className="section section--dark" aria-labelledby="problems-title">
      <div className="wrap">
        <h2 id="problems-title" className="section__title">Pick a problem</h2>
        <p className="section__lead">
          Choose something you need built. You will see how I would approach it and the project where I already did.
        </p>
        <div className="problems">
          <div className="problems__choices" role="group" aria-label="Problems">
            {problems.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === active}
                onClick={() => setActive(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="problems__answer" key={problem.id} aria-live="polite">
            <h3>How I would build it</h3>
            <ol>
              {problem.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
            <Link to={`/projects/${project.slug}`} className="problems__proof">
              <img src={project.image} alt="" />
              <span>
                <span className="problems__proof-label">Already built in</span>
                <strong>{project.name}</strong>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className="wrap">
        <h2 id="edu-title" className="section__title">Education</h2>
        <ol className="timeline">
          {profile.education.map((e) => (
            <li key={e.degree}>
              <p className="timeline__when">{e.period}</p>
              <h3>{e.degree}</h3>
              <p className="timeline__where">{e.school}</p>
              <ul>
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" className="section section--alt" aria-labelledby="blog-title">
      <div className="wrap">
        <h2 id="blog-title" className="section__title">Blog</h2>
        <p className="section__lead">Things that went wrong while building, and what they taught me.</p>
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.slug} className="post-card">
              <p className="post-card__meta">
                <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readMinutes} min read
              </p>
              <h3>
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </h3>
              <p>{p.excerpt}</p>
            </li>
          ))}
        </ul>
        <Link to="/blog" className="btn btn--ghost blog-all">
          See all posts
        </Link>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div>
          <h2 id="contact-title" className="section__title">Contact</h2>
          <p className="section__lead">
            Have a project, a job or a question? Email is best. I usually reply within a day.
          </p>
        </div>
        <ul className="contact__list">
          <li>
            <a href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" />
              <span>
                <span className="contact__label">Email</span>
                {profile.email}
              </span>
            </a>
          </li>
          <li>
            <a href={profile.phoneHref}>
              <FiPhone aria-hidden="true" />
              <span>
                <span className="contact__label">Phone</span>
                {profile.phone}
              </span>
            </a>
          </li>
          <li>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" />
              <span>
                <span className="contact__label">WhatsApp</span>
                {profile.phone}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <PickAProblem />
      <Education />
      <Blog />
      <Contact />
    </>
  );
}

export { formatDate };
