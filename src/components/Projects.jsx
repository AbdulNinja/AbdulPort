import React from 'react';
import './Projects.css';


const projects = [
{title:'Project One',desc:'A short description. Tech used: React.',link:'#'},
{title:'Project Two',desc:'A short description. Tech used: JS & CSS.',link:'#'},
{title:'Project Three',desc:'A short description. Tech used: API integration.',link:'#'},
]


export default function Projects(){
return (
<div>
<h2>Projects</h2>
<div className="projects-grid">
{projects.map(p => (
<article className="project-card" key={p.title}>
<h3>{p.title}</h3>
<p className="muted">{p.desc}</p>
<a href={p.link} className="project-link">View →</a>
</article>
))}
</div>
</div>
)
}