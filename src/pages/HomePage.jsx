import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import BackToTop from '../components/BackToTop'
import ScrollProgress from '../components/ScrollProgress'
import FloatingElements from '../components/FloatingElements'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import '../styles/pages/HomePage.scss'
import '../styles/global.scss'

const HomePage = () => {
  useScrollAnimation()

  return (
    <div className="homepage">
      <ScrollProgress />
      <FloatingElements />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <BackToTop />
    </div>
  )
}

export default HomePage