import './Navbar.css'
import { useState, useEffect } from 'react'
import emblem from '../assets/logo-emblem.webp'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      // The footer is too short to reach the top, so the page end counts as contact
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const current = ['home', 'about', 'services', 'contact'].find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect()
        return rect && rect.top <= 120 && rect.bottom >= 120
      })
      setActiveLink(atEnd ? 'contact' : current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar">
      <a href="#home" className="navbar__brand" onClick={closeMenu}>
        <img src={emblem} alt="" width="320" height="320" />
        <span>
          <span className="navbar__name">SIMRAN SURVE</span>
          <span className="navbar__role">Clinical Psychotherapist &amp; Counsellor</span>
        </span>
      </a>

      <button
        type="button"
        className={`navbar__toggle ${isOpen ? 'navbar__toggle--open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="site-menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav id="site-menu" className={`navbar__menu ${isOpen ? 'navbar__menu--open' : ''}`}>
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`navbar__link ${activeLink === id ? 'navbar__link--active' : ''}`}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
