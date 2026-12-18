import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar({ t, onToggleLang }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // While the menu is open, let the Escape key close it.
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    // Cleanup: runs when the menu closes or the component is removed
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">
      <a className="navbar-brand" href="#hero" onClick={closeMenu}>
        JR
      </a>

      <div className="navbar-actions">
        <nav id="main-menu" className={`navbar-links ${isMenuOpen ? 'is-open' : ''}`}>
          {t.links.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLang}
          aria-label={t.switchLabel}
        >
          {t.switchTo}
        </button>

        <button
          type="button"
          className={`burger ${isMenuOpen ? 'is-open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
