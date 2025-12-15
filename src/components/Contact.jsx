import React from 'react';
import './Contact.css';


export default function Contact(){
return (
<div className="contact">
<h2>Contact</h2>
<p className="muted">Want to work together? Send a message.</p>
<form className="contact-form" onSubmit={(e)=>{ e.preventDefault(); alert('Replace this with EmailJS or your preferred backend.')}}>
<div className="row">
<input placeholder="Name" required />
<input placeholder="Email" type="email" required />
</div>
<textarea placeholder="Message" required />
<button className="btn primary" type="submit">Send Message</button>
</form>
</div>
)
}