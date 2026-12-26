import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-text">
        <p className="accent rise">{profile.role}</p>
        <h1 className="rise d1">{profile.headline}</h1>
        <p className="muted lead rise d2">{profile.intro}</p>
        <div className="row rise d3">
          <a href="#work" className="btn btn-accent lift">See my work</a>
          <a href="/resume.pdf" download="ShaalamTyagi_resume.pdf" className="btn btn-outline lift">Download resume</a>
        </div>
      </div>
      <img className="photo" src="/photo.jpg" alt={profile.name} />
    </header>
  );
}
