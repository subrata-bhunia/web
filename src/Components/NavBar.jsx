import React, { useEffect, useState } from 'react';
import logo from '../logo.svg';
import {NavLink} from 'react-router-dom';

const NavBar = () => {
  const [scrolled, setScrolled] = useState(window.scrollY > 20);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container-fluid">
        <NavLink exact className="navbar-brand site-brand" to="/" onClick={closeMenu}>
          <img src={logo} alt="" loading="lazy" className="brand-logo" />
          <span className="navbar-brand-title">Subrata</span>
        </NavLink>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="nav-toggle-icon" />
        </button>
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink exact activeClassName="active-menu" className="nav-link" aria-current="page" to="/" onClick={closeMenu}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink exact activeClassName="active-menu" className="nav-link" to="/services" onClick={closeMenu}>Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink exact activeClassName="active-menu" className="nav-link" to="/skills" onClick={closeMenu}>Skills</NavLink>
            </li>
            <li className="nav-item">
              <NavLink exact activeClassName="active-menu" className="nav-link" to="/contact" onClick={closeMenu}>News</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;