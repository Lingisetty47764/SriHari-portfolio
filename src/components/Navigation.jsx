import React, { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
const links = [['Home','home'],['About','about'],['Education','education'],['Skills','skills'],['Experience','experience'],['Projects','projects'],['Contact','contact']]
export default function Navigation({scrolled,theme,toggleTheme}) {
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) setActive(entry.target.id) }), {rootMargin:'-28% 0px -62% 0px'})
    links.forEach(([,id]) => { const el=document.getElementById(id); if(el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  return <header className={`site-header ${scrolled?'is-scrolled':''}`}><nav className="navbar">
    <a href="#home" className="brand"><span className="brand-icon">SH</span><span>Lingisetty Sri Hari<small>PORTFOLIO</small></span></a>
    <div className="desktop-nav">{links.map(([label,id])=><a key={id} className={active===id?'active':''} href={`#${id}`}>{label}</a>)}</div>
    <div className="nav-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">{theme==='dark'?<Sun/>:<Moon/>}</button><button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>
  </nav>{open&&<div className="mobile-nav">{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}</div>}</header>
}
