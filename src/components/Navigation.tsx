import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <span className="nav-icon">📊</span>
          <span className="nav-text">
            <strong>capitalmind</strong>
            <span className="nav-premium">premium</span>
          </span>
        </div>
        
        <div className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Home
          </NavLink>
          <NavLink 
            to="/portfolio" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Portfolios
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;