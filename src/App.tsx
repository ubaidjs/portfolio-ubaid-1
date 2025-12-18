import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <motion.div
            className="nav-logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.div>
          <ul className="nav-links">
            {['about', 'skills', 'projects', 'contact'].map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className={`nav-link ${activeSection === link ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link)
                  }}
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
              </svg>
            </a>
            <a href="mailto:contact@example.com" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-container">
          <motion.div
            className="hero-content"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div className="hero-badge" variants={fadeInUp}>
              Front-End Developer
            </motion.div>
            <motion.h1 className="hero-title" variants={fadeInUp}>
              Talk is cheap.
              <br />
              Show me the code.
            </motion.h1>
            <motion.p className="hero-subtitle" variants={fadeInUp}>
              I design and code beautifully simple things, and I love what I do.
            </motion.p>
            <motion.a
              href="#contact"
              className="hero-cta"
              variants={fadeInUp}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact')
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              LET'S CHAT!
            </motion.a>
            <div className="stats">
              <motion.div
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className="stat-number">12</div>
                <div className="stat-label">Years Experience</div>
              </motion.div>
              <motion.div
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <div className="stat-number">165</div>
                <div className="stat-label">Projects Completed</div>
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="hero-image-placeholder">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" fill="var(--bg-tertiary)" />
                <circle cx="100" cy="80" r="30" fill="var(--text-secondary)" />
                <path d="M 50 140 Q 100 120 150 140" stroke="var(--text-secondary)" strokeWidth="8" fill="none" />
              </svg>
              <div className="tech-icon angular">A</div>
              <div className="tech-icon js">JS</div>
              <div className="tech-icon python">PY</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <motion.div
          className="about-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Introduce</div>
          <h2 className="section-title">Hello! I'm a Developer</h2>
          <p className="section-subtitle">
            Every great design begins with an even better story
          </p>
          <div className="about-content">
            <motion.p
              className="about-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              I'm a passionate front-end developer with a love for creating
              beautiful, functional, and user-friendly web experiences. With
              years of experience in modern web technologies, I specialize in
              turning complex problems into simple, elegant solutions.
            </motion.p>
            <motion.p
              className="about-text"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              My approach combines clean code, thoughtful design, and
              performance optimization to deliver exceptional digital products
              that users love. I'm always learning, always building, and always
              pushing the boundaries of what's possible on the web.
            </motion.p>
          </div>
          <motion.div
            className="services"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div
              className="service-card active"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="service-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="service-title active">Design</h3>
              <p className="service-description">
                Create digital products with unique ideas
              </p>
              <div className="service-count">20 PROJECTS</div>
            </motion.div>
            <motion.div
              className="service-card"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="service-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                </svg>
              </div>
              <h3 className="service-title">Front-End</h3>
              <p className="service-description">
                I develop front-end with coding super smooth
              </p>
              <div className="service-count">165 PROJECTS</div>
            </motion.div>
            <motion.div
              className="service-card"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="service-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="service-title">SEO</h3>
              <p className="service-description">
                Boost your business with SEO optimize
              </p>
              <div className="service-count">3 PROJECTS</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <motion.div
          className="skills-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Skills</div>
          <h2 className="section-title">Technologies I Work With</h2>
          <motion.div
            className="skills-grid"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              'React',
              'TypeScript',
              'JavaScript',
              'Node.js',
              'Python',
              'HTML/CSS',
              'Git',
              'Vite',
              'Angular',
              'Vue',
              'Next.js',
              'MongoDB'
            ].map((skill, index) => (
              <motion.div
                key={skill}
                className="skill-item"
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="skill-icon">
                  {skill === 'React' && '⚛️'}
                  {skill === 'TypeScript' && '📘'}
                  {skill === 'JavaScript' && '📜'}
                  {skill === 'Node.js' && '🟢'}
                  {skill === 'Python' && '🐍'}
                  {skill === 'HTML/CSS' && '🎨'}
                  {skill === 'Git' && '🔀'}
                  {skill === 'Vite' && '⚡'}
                  {skill === 'Angular' && '🅰️'}
                  {skill === 'Vue' && '💚'}
                  {skill === 'Next.js' && '▲'}
                  {skill === 'MongoDB' && '🍃'}
                </div>
                <div className="skill-name">{skill}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <motion.div
          className="projects-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Latest Works</h2>
          <p className="section-subtitle">
            Perfect solutions for digital experience
          </p>
          <motion.div
            className="projects-grid"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              {
                title: 'Finaco',
                description:
                  'A modern financial dashboard application with real-time analytics and beautiful UI design.',
                tags: ['GatsbyJs', 'React', 'HTML'],
                color: '#61dafb'
              },
              {
                title: 'Focus',
                description:
                  'A productivity app to manage your daily to-dos. Organize projects and get things done.',
                tags: ['React', 'HTML'],
                color: '#9b59b6'
              },
              {
                title: 'E-Commerce Platform',
                description:
                  'Full-featured e-commerce solution with payment integration and admin dashboard.',
                tags: ['Next.js', 'TypeScript', 'Stripe'],
                color: '#e74c3c'
              }
            ].map((project, index) => (
              <motion.div
                key={project.title}
                className="project-card"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div
                  className="project-image"
                  style={{ background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)` }}
                >
                  <div
                    style={{
                      fontSize: '4rem',
                      opacity: 0.3,
                      color: project.color
                    }}
                  >
                    {project.title[0]}
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="#" className="project-link">
                      View Project →
                    </a>
                    <a href="#" className="project-link">
                      GitHub →
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <motion.div
          className="contact-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind? I'd love to hear about it.
          </p>
          <div className="contact-content">
            <motion.a
              href="mailto:contact@example.com"
              className="contact-email"
              whileHover={{ scale: 1.05 }}
            >
              contact@example.com
            </motion.a>
            <motion.div
              className="contact-social"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {[
                { name: 'GitHub', href: 'https://github.com' },
                { name: 'Twitter', href: 'https://twitter.com' },
                { name: 'LinkedIn', href: 'https://linkedin.com' },
                { name: 'Email', href: 'mailto:contact@example.com' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-icon"
                  variants={fadeInUp}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.name === 'GitHub' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  )}
                  {social.name === 'Twitter' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                    </svg>
                  )}
                  {social.name === 'LinkedIn' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  )}
                  {social.name === 'Email' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  )}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
