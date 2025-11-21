import React, { useState, useEffect } from 'react'
import { smoothScrollToClass } from '../utils/smoothScroll'
import ThemeToggle from './ThemeToggle'
import '../styles/components/Navbar.scss'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span>Vignesh M</span>
        </div>
        
        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => smoothScrollToClass('.hero')}>Home</a>
          <a href="#about" onClick={() => smoothScrollToClass('.about')}>About</a>
          <a href="#skills" onClick={() => smoothScrollToClass('.skills')}>Skills</a>
          <a href="#projects" onClick={() => smoothScrollToClass('.projects')}>Projects</a>
          <a href="#contact" onClick={() => smoothScrollToClass('.contact')}>Contact</a>
        </div>
        
        <div className="nav-actions">
          <ThemeToggle />
        </div>

        <div className="nav-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar