import React, { useState, useEffect } from 'react'
import '../styles/components/ThemeToggle.scss'

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
      document.documentElement.setAttribute('data-theme', savedTheme)
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDark(prefersDark)
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
    }
  }, [])

  const toggleTheme = (e) => {
    const newTheme = isDark ? 'light' : 'dark'
    setIsAnimating(true)
    setIsDark(!isDark)

    // Add ripple effect
    const button = e.currentTarget
    const ripple = document.createElement('span')
    ripple.classList.add('ripple')
    button.appendChild(ripple)

    setTimeout(() => ripple.remove(), 600)
    setTimeout(() => setIsAnimating(false), 300)

    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <button
      className={`theme-toggle ${isAnimating ? 'animating' : ''}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="toggle-background">
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="star" style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.2}s`
            }} />
          ))}
        </div>
      </div>
      <div className="toggle-track">
        <div className={`toggle-thumb ${isDark ? 'dark' : 'light'}`}>
          <div className="icon-wrapper">
            {isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="moon-icon">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="sun-icon">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </button>
  )
}

export default ThemeToggle