import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer>
      <span className="accent">{profile.name}</span>, {profile.role}
    </footer>
  );
}
