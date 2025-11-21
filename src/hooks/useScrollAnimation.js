import { useEffect } from 'react'

export const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          } else {
            entry.target.classList.remove('animate')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-up, .scroll-animate-fade, .scroll-animate-bounce, .scroll-animate-slide-up, .scroll-animate-zoom, .scroll-animate-flip, .scroll-stagger')
    
    // Stagger animation for multiple elements
    const staggerElements = document.querySelectorAll('.scroll-stagger')
    staggerElements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.1}s`
    })
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}