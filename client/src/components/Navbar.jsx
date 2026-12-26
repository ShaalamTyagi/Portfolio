import ThemeToggle from './ThemeToggle.jsx';
import { profile } from '../data/profile.js';

export default function Navbar({ dark, onToggle }) {
  return (
    <nav className="nav">
      <span className="logo">{profile.name}</span>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#stack">Skills</a>
        <a href="#work">Projects</a>
        <ThemeToggle dark={dark} onToggle={onToggle} />
        <a href="#contact" className="btn btn-solid">Contact me</a>
      </div>
    </nav>
  );
}
