import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import './App.css';


export default function App(){
return (
<div>
<Navbar />
<main>
<Hero />
<section id="about" className="section container"><About /></section>
<section id="skills" className="section container"><Skills /></section>
<section id="projects" className="section container"><Projects /></section>
<section id="experience" className="section container"><Experience /></section>
<section id="contact" className="section container"><Contact /></section>
</main>
<footer className="footer center">
<div className="container">© {new Date().getFullYear()} Your Name. All rights reserved.</div>
</footer>
</div>
)
}