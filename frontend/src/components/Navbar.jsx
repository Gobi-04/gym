
import React from 'react';
import { Link } from 'react-router-dom';
import gymLogo from '../assets/gym-logo.png';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <a href="#home" className="brand">
          <img src={gymLogo} alt="FitGuide Logo" />
        </a>

        <nav className="nav-links">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#coaches">COACHES</a>
          <a href="#membership">MEMBERSHIP</a>
          <a href="#contact">CONTACT</a>
        </nav>

        <div className="nav-right">
          <Link to="/login" className="login-link">LOGIN</Link>
          <Link to="/login?mode=signup" className="join-link">
            JOIN NOW
          </Link>
        </div>

      </div>
      <hr className="navbar-hr" />
    </header>
  );
}

export default Navbar;
