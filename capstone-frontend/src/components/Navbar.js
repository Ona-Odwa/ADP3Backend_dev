// Top navigation bar component with responsive design and conditional rendering based on user authentication and admin status. 
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, isAdmin, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          LMNOP
        </Link>

        <button className="btn d-md-none" onClick={toggleMenu}>
          ☰
        </button>

        <ul className={`navbar-nav ${isMenuOpen ? 'mobile-menu-open' : 'd-none d-md-flex'}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/courses" className="nav-link" onClick={() => setIsMenuOpen(false)}>Courses</Link>
          </li>
          <li className="nav-item">
            <Link to="/quizzes" className="nav-link" onClick={() => setIsMenuOpen(false)}>Quizzes</Link>
          </li>
          {user && (
            <li className="nav-item">
              <Link to="/enrollment" className="nav-link" onClick={() => setIsMenuOpen(false)}>My Learning</Link>
            </li>
          )}
          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </li>
          {isAdmin && (
            <li className="nav-item">
              <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>Admin</Link>
            </li>
          )}
          {user ? (
            <li className="nav-item">
              <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="btn btn-secondary">
                Logout
              </button>
            </li>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="btn" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;