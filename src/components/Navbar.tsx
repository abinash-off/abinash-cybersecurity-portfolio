"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
const links = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Certifications", "certifications"], ["Contact", "contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav-shell"><nav className="container nav-inner" aria-label="Main navigation"><a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">A.</span> {portfolio.name}</a><button className="mobile-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-links" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button><div id="main-links" className={`nav-links ${open ? "open" : ""}`}>{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-resume" href="#resume" onClick={()=>setOpen(false)}>Resume ↗</a></div></nav></header>;
}
