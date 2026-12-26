import { profile } from '../data/profile.js';
import { skillGroups } from '../data/skills.js';

export default function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <p className="muted">{profile.about}</p>
      <p><strong>Education:</strong> {profile.education}</p>
      <div className="grid">
        {Object.entries(skillGroups).map(([group, items]) => (
          <div className="card lift" key={group}>
            <h3>{group}</h3>
            <div className="chips">
              {items.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
