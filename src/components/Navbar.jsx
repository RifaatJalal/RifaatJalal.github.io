import './Navbar.css'

function Navbar({ t, onToggleLang }) {
  return (
    <header className="navbar">
      <a className="navbar-brand" href="#hero">
        JR
      </a>

      <nav className="navbar-links">
        {t.links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLang}
          aria-label={t.switchLabel}
        >
          {t.switchTo}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
