import React from 'react';
import './Hero.css';


export default function Hero(){
return (
<section className="hero center">
<div className="container hero-inner">
<div className="hero-text">
<h1 className="hero-title">Hi, I’m Abdul <span className="name"></span></h1>
<p className="hero-sub">I build accessible, performant, and beautiful web experiences using React and modern tooling.</p>
<div className="cta-row">
<a className="btn primary" href="#projects">See Projects</a>
<a className="btn outline" href="#contact">Contact Me</a>
</div>
</div>
<div className="hero-card">
<div className="card-content">
<h4>Selected Skills</h4>
<ul className="skill-list">
<li>React</li>
<li>JavaScript (ES6+)</li>
<li>CSS &amp; Responsive Design</li>
</ul>
</div>
</div>
</div>
</section>
)
}