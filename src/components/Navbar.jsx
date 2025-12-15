import React from 'react';
import './Navbar.css';


export default function Navbar(){
return (
<header className="nav">
<div className="container nav-inner">
<div className="brand">My Portfolio</div>
<nav className="nav-links">
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#experience">Experience</a>
<a href="#contact">Contact</a>
</nav>
</div>
</header>
)
}