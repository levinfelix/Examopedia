import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import '../styles/Header.css';

function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth).then(() => navigate('/')).catch(console.error);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">Examopedia</Link>
        <nav className="nav-links">
          <Link to="/quiz">Quiz</Link>
          <Link to="/studymaterials">Study Materials</Link>
          <Link to="/scoreboard">Scoreboard</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
        <nav className="nav">
          <div className="auth-box">
            {user ? <button onClick={handleLogout}>Logout</button> : <Link to="/login" className="nav-link">Login/Signup</Link>}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;