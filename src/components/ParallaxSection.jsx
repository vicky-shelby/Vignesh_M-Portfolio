import React, { useEffect, useRef } from 'react'
import '../styles/components/ParallaxSection.scss'

const ParallaxSection = ({ children, speed = 0.5, className = '' }) => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.pageYOffset
        const parallax = sectionRef.current.querySelector('.parallax-content')
        if (parallax) {
          const yPos = -(scrolled * speed)
          parallax.style.transform = `translateY(${yPos}px)`
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div ref={sectionRef} className={`parallax-section ${className}`}>
      <div className="parallax-content">
        {children}
      </div>
    </div>
  )
}

export default ParallaxSection