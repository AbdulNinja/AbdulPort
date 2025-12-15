import React from 'react';
import './Experience.css';


const roles = [
{title:'Frontend Developer - Example Co', date:'Jan 2023 - Present',desc:'Built features using React & improved performance.'}
]


export default function Experience(){
return (
<div>
<h2>Experience</h2>
<div className="exp-list">
{roles.map(r=> (
<div className="exp-item" key={r.title}>
<h3>{r.title}</h3>
<p className="muted small">{r.date}</p>
<p>{r.desc}</p>
</div>
))}
</div>
</div>
)
}