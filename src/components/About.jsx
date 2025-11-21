import React from 'react'
import '../styles/components/About.scss'

const About = () => {
  return (
    <section className="about">
      <div className="about-content">
        <h2 className="scroll-animate-zoom">About Me</h2>
        <p className="scroll-animate-slide-up">I'm a passionate full stack developer with experience in modern web technologies. Currently pursuing my final year in Computer Science, I love creating innovative solutions and learning new technologies.</p>
        <div className="about-stats scroll-animate-flip">
          <div className="stat-item scroll-stagger">
            <h3>15+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat-item scroll-stagger">
            <h3>3+</h3>
            <p>Years Learning</p>
          </div>
          <div className="stat-item scroll-stagger">
            <h3>8+</h3>
            <p>Technologies</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About