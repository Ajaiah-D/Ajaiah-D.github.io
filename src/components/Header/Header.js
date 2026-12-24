import React, { useEffect, useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import './Header.css'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <a href="#about" className="header-logo" onClick={() => setMenuOpen(false)}>
        <svg className="header-logo__mark" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="2" fill="#fc88e5" />
          <path d="M4.5 26H9.7L15.6 11.2 22.3 26H27.5L18.5 6H12.5Z" fill="#131315" />
          <path d="M10.5 24 12.18 19.8 17.58 15.5 19.47 19.7Z" fill="#fff" />
        </svg>
        Ajaiah Darlington
      </a>

      <nav className={`header-nav ${menuOpen ? 'header-nav--open' : ''}`}>
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <ThemeToggle />
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}

export default Header
