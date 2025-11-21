import React from 'react'
import '../styles/components/Skills.scss'

const Skills = () => {
  const skills = ['React', 'JavaScript', 'Node.js', 'CSS', 'Python', 'MongoDB', 'Express', 'Git']
  
  return (
    <section className="skills">
      <h2 className="scroll-animate-bounce">Skills & Technologies</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index} className="scroll-stagger">{skill}</span>
        ))}
      </div>
    </section>
  )
}

export default Skills