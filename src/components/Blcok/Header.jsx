import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>Exclusive</h1>
        </div>

        <nav className="nav">
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Sign Up</a></li>
          </ul>
        </nav>

        <div className="header-right">
          <div className="search-box">
            <input type="text" placeholder="What are you looking for?" />
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
          </div>
          <div className="icons">
            <div className="icon-badge">
              <i className="fa-regular fa-heart"></i>
              <span>4</span>
            </div>
            <i className="fa-solid fa-cart-shopping icon-item"></i>
            <i className="fa-regular fa-user icon-item"></i>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;