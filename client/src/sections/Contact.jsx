import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <section id="contact" className="card contact">
      <h2>Let's build something together</h2>
      <p className="muted">Have a role or a project in mind? Send me a message.</p>
      <a className="btn btn-accent lift email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="row">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}
