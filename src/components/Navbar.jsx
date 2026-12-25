import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="SkillSwap home">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span>skill<span className="brand-light">swap</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#explore" onClick={closeMenu}>Explore skills</a>
          <a href="#share" onClick={closeMenu}>Share skills</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="button button-dark nav-join" href="#share" onClick={closeMenu}>
            Join the community <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
