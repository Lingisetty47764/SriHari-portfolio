import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, Languages } from 'lucide-react'
export default function Education({ education = [], certifications = [], languages = [] }) {
  return <section id="education" className="section page-width"><div className="section-heading"><small>EDUCATION & CREDENTIALS</small><h2>Learning that builds <em>capability.</em></h2><p>Academic foundation, professional certification and communication.</p></div><div className="education-grid">
    <motion.article className="education-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="education-icon"><GraduationCap/></div><h3>Education</h3>{education.map((item,i)=><div className="education-entry" key={i}><b>{item.degree}</b><span>{item.institution}</span><small>{item.period}</small></div>)}</motion.article>
    <motion.article className="education-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.08}}><div className="education-icon"><Award/></div><h3>Certifications & Achievements</h3><ul>{certifications.map(item=><li key={item}>{item}</li>)}</ul></motion.article>
    <motion.article className="education-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.16}}><div className="education-icon"><Languages/></div><h3>Languages</h3><div className="tag-list">{languages.map(item=><span key={item}>{item}</span>)}</div></motion.article>
  </div></section>
}
