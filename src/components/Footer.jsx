// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import '../styles/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Examopedia. All rights reserved.</p>
        <nav className="footer-nav">
          <Link to="/about">About Us</Link> {/* Added About Us link */}
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;