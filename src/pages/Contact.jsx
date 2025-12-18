import React, { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    setSubmitted(true);
    console.log('Contact Form Data:', { name, email, message });
    setName('');
    setEmail('');
    setMessage('');
  };

  if (submitted) {
    return (
      <div className="contact-container page-content">
        <div className="contact-form success content-box">
          <h2>Thank You!</h2>
          <p>Your message has been sent.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-container page-content">
      <div className="contact-form content-box">
        <h2>Contact Us</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;