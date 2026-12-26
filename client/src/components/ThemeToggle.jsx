export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="switch" onClick={onToggle}>
      <span className="track"><span className="knob" /></span>
    </button>
  );
}
