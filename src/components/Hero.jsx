import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github, Linkedin, MapPin, Code2, ShieldCheck } from 'lucide-react'
export default function Hero({data}) {
  const [role,setRole] = useState(0)
  useEffect(()=>{const timer=setInterval(()=>setRole(v=>(v+1)%data.roles.length),2400);return()=>clearInterval(timer)},[data.roles.length])
  const ticker=['Python','SQL','Pandas','NumPy','Scikit-learn','CatBoost','XGBoost','LightGBM','PyTorch','TensorFlow','Power BI','SHAP','Streamlit','MLflow','Azure Data Factory','Git','GitHub']
  return <>
    <section id="home" className="hero-section page-width">
      <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}}>
        <div className="availability"><i/>Open to work</div>
        <h1><span>Hi, I’m</span><strong>{data.name}</strong></h1>
        <div className="role-line"><AnimatePresence mode="wait"><motion.span key={role} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.25}}>{data.roles[role]}</motion.span></AnimatePresence></div>
        <p>{data.hero.description}</p>
        <div className="hero-buttons"><a className="btn btn-primary" href="#projects">View Work <ArrowUpRight/></a><a className="btn btn-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <ExternalLink/></a></div>
        <div className="hero-location"><MapPin/>{data.location}</div>
        <div className="hero-social"><a href={data.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href={data.github} target="_blank" rel="noreferrer"><Github/> GitHub</a></div>
      </motion.div>
      <motion.div className="hero-portrait" initial={{opacity:0,y:28,rotate:2}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:.9,delay:.15}}>
        <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/><div className="portrait-frame"><img src="/profile.webp" alt="Lingisetty Sri Hari"/></div>
        <motion.div className="float-chip chip-one" animate={{y:[0,-9,0]}} transition={{duration:4,repeat:Infinity}}><Code2/> Python · ML</motion.div>
        <motion.div className="float-chip chip-two" animate={{y:[0,8,0]}} transition={{duration:5,repeat:Infinity}}><ShieldCheck/> Credit Risk</motion.div>
      </motion.div>
    </section>
    <div className="ticker"><div className="ticker-track">{[...ticker,...ticker].map((skill,i)=><span key={`${skill}-${i}`}>{skill}</span>)}</div></div>
  </>
}
