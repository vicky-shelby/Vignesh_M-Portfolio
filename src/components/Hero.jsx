import React, { useState, useEffect } from 'react'
import { smoothScrollToClass } from '../utils/smoothScroll'
import '../styles/components/Hero.scss'

const Hero = () => {
  const [text, setText] = useState('')
  const fullText = 'Full Stack Developer'
  
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, index))
      index++
      if (index > fullText.length) {
        clearInterval(timer)
      }
    }, 100)
    
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="text-content">
          <h1 className="name-animation">Vignesh M</h1>
          <p className="typing-text">{text}<span className="cursor">|</span></p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => smoothScrollToClass('.projects')}>View Projects</button>
            <button className="btn-secondary" onClick={() => smoothScrollToClass('.contact')}>Contact Me</button>
            <a href="mailto:vickyshelbys@gmail.com" className="btn-email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email Me
            </a>
          </div>
        </div>
        <div className="image-container">
          <img src="/me insta.jpg" alt="Vignesh" className="profile-img" />
        </div>
      </div>
      <div className="scroll-indicator" onClick={() => smoothScrollToClass('.about')}>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero