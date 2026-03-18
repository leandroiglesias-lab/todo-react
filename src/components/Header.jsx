import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Home',     href: '/#home' },
  { label: 'About',    href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact',  href: '/#contact' },
];

export default function Header({ navigate }) {
  const [open, setOpen] = useState(false);

  function handleNavigate(e, path) {
    e.preventDefault();
    setOpen(false);
    navigate(path);
  }

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__icon">⚖</span>
        <span className="header__name">Martínez &amp; Associates</span>
      </div>

      <button
        className={`header__burger${open ? ' header__burger--open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`header__nav${open ? ' header__nav--open' : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="header__link" onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="/leads"
          className="header__link header__link--leads"
          onClick={e => handleNavigate(e, '/leads')}
        >
          Leads
        </a>
      </nav>
    </header>
  );
}
