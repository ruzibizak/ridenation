import React from 'react';
import logo from '../media/RideNationLogo.png';

const Header = ({ onAdminClick }) => {
  return (
    <header>
      <div className="container header-container">
        <div className="logo">
          <img src={logo} alt="Ride Nation Logo" />
          <span>Ride Nation</span>
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#ride">Ride</a>
          <a href="#gallery">Gallery</a>
          <a href="#safety">Safety</a>
          <a href="#contact">Get In Touch</a>
        </nav>
        <div className="header-btns">
          <button className="btn btn-outline" onClick={onAdminClick}>Admin</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
