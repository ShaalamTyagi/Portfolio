import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section id="work">
      <h2>Projects</h2>
      {projects.map((p) => (
        <article className="card project" key={p.title}>
          <p className="accent">{p.subtitle}</p>
          <h3>{p.title}</h3>
          <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          {p.screenshots.length > 0 && (
            <div className="grid">
              {p.screenshots.map((shot) => (
                <figure key={shot.src}>
                  <img src={shot.src} alt={`${p.title} ${shot.label}`} />
                  <figcaption className="muted">{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          )}
          <div className="row">
            <a className="btn btn-accent lift" href={p.live} target="_blank" rel="noreferrer">Live demo</a>
            <a className="btn btn-outline lift" href={p.code} target="_blank" rel="noreferrer">{p.codeLabel}</a>
          </div>
        </article>
      ))}
      <p className="soon">More projects coming soon.</p>
    </section>
  );
}
