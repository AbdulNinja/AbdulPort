import React from 'react';
import './Skills.css';


const skills = [
'HTML5','CSS3','JavaScript','React','Git','Responsive Design','Accessibility'
]


export default function Skills(){
return (
<div>
<h2>Skills</h2>
<div className="skills-grid">
{skills.map(s => (
<div className="skill-card" key={s}>{s}</div>
))}
</div>
</div>
)
}