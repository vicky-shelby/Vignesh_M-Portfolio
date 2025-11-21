import React from 'react'
import '../styles/components/Projects.scss'

const Projects = () => {
  const [viewMode, setViewMode] = React.useState('grid')
  
  const projects = [
    {
      title: "Inventory Management System",
      description: "Full-stack web application for managing inventory with real-time tracking, automated alerts, and comprehensive reporting dashboard. Features include stock monitoring, supplier management, and analytics.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      category: "Final Year Project",
      status: "Completed",
      duration: "6 months",
      team: "4 members"
    },
    {
      title: "Driver License Detection System",
      description: "AI-powered system using computer vision to detect and validate driver licenses with OCR technology for automated verification. Includes fraud detection and database integration.",
      tech: ["Python", "OpenCV", "TensorFlow", "Flask"],
      category: "College Project",
      status: "In Progress",
      duration: "4 months",
      team: "3 members"
    },
    {
      title: "Mini E-Commerce Platform",
      description: "Responsive e-commerce website with payment integration, user authentication, and admin panel for product management. Features shopping cart, order tracking, and inventory management.",
      tech: ["React", "Firebase", "Stripe API", "CSS3"],
      category: "College Project",
      status: "Completed",
      duration: "3 months",
      team: "2 members"
    },
    {
      title: "Student Management Portal",
      description: "Web-based portal for managing student records, attendance tracking, grade management, and communication between students and faculty.",
      tech: ["PHP", "MySQL", "Bootstrap", "jQuery"],
      category: "Mini Project",
      status: "Completed",
      duration: "2 months",
      team: "Solo"
    },
    {
      title: "Weather Forecast App",
      description: "Mobile-responsive weather application with location-based forecasts, weather alerts, and historical data visualization using weather APIs.",
      tech: ["JavaScript", "Weather API", "Chart.js", "CSS3"],
      category: "Personal Project",
      status: "Completed",
      duration: "1 month",
      team: "Solo"
    }
  ]

  return (
    <section className="projects">
      <div className="projects-container">
        <h2 className="scroll-animate-up">Academic & Personal Projects</h2>
        <p className="projects-subtitle scroll-animate">Showcasing innovative solutions and technical expertise</p>
        
        <div className="view-toggle scroll-animate">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
            </svg>
            Grid
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
            </svg>
            List
          </button>
        </div>
        
        <div className={`projects-container-view ${viewMode}`}>
          {projects.map((project, index) => {
            const statusClass = project.status.toLowerCase().split(' ').join('-')
            return (
              <div key={index} className={`project-card scroll-animate-${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="project-content">
                  <div className="project-header">
                    <span className="project-category">{project.category}</span>
                    <span className={`project-status ${statusClass}`}>
                      {project.status}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  
                  {viewMode === 'list' && (
                    <div className="project-meta">
                      <span className="meta-item">Duration: {project.duration}</span>
                      <span className="meta-item">Team: {project.team}</span>
                    </div>
                  )}
                  
                  <div className="tech-stack">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="project-actions">
                  <button className="btn-view">View Details</button>
                  <button className="btn-demo">Live Demo</button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects