import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUpRight, X, Menu, Download, MapPin, Sparkles, ShieldCheck, Code2, ExternalLink } from 'lucide-react'
import profileData from './data/profile.json'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Education from './components/Education'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [selectedProject, setSelectedProject] = useState(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const onKey = e => e.key === 'Escape' && setSelectedProject(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [selectedProject])

  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')

  return (
    <div className={`site-shell ${theme === 'light' ? 'theme-light' : 'theme-dark'}`}>
      <motion.div className="reading-progress" style={{ scaleX: progress }} />
      <div className="ambient-bg" aria-hidden="true"><span /><span /><span /></div>
      <div className="dot-texture" aria-hidden="true" />
      <Navigation scrolled={scrolled} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero data={profileData} />
        <About data={profileData.about} />
        <Experience items={profileData.experience} />
        <Education education={profileData.education} certifications={profileData.certifications} languages={profileData.languages} />
        <Skills skills={profileData.skills} />
        <Projects projects={profileData.projects} onProjectClick={setSelectedProject} />
        <Contact contact={profileData} />
      </main>
      <footer className="site-footer">
        <a href="#home" className="footer-brand">SH. <span>LINGISETTY SRI HARI</span></a>
        <span>© {new Date().getFullYear()} Lingisetty Sri Hari · Built with React</span>
        <div className="footer-social">
          <a href={profileData.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={profileData.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={`mailto:${profileData.email}`} aria-label="Email"><Mail /></a>
        </div>
      </footer>
      <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUpRight /></a>
      <AnimatePresence>
        {selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && setSelectedProject(null)}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={selectedProject.title} initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close"><X /></button>
            <div className={`modal-art art-${selectedProject.visual}`}><span>PROJECT CASE STUDY</span><strong>{selectedProject.title}</strong><div className="art-bars">{[38,64,49,83,59,92,72].map((v,i)=><i key={i} style={{height:`${v}%`}} />)}</div></div>
            <div className="modal-content"><small className="eyebrow">{selectedProject.group} · {selectedProject.type}</small><h2>{selectedProject.title}</h2><p>{selectedProject.description}</p><h3>Work highlights</h3><ul>{selectedProject.details.map((item,i)=><li key={i}>{item}</li>)}</ul><h3>Technology stack</h3><div className="tag-list">{selectedProject.stack.map(s=><span key={s}>{s}</span>)}</div>{selectedProject.metrics && <div className="modal-metrics">{selectedProject.metrics.map(([v,l])=><div key={l}><b>{v}</b><span>{l}</span></div>)}</div>}{selectedProject.metric && <div className="single-metric"><b>{selectedProject.metric}</b><span>{selectedProject.metricLabel}</span></div>}<p className="confidential-note">Project details are based on the information provided. Confidential client data is not displayed.</p></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
  )
}
