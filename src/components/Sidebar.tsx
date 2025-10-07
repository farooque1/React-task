import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const toggleSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      <button 
        className="mobile-toggle" 
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        {isMobileOpen ? '✕' : '☰'}
      </button>
      
      <aside className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">📊</span>
            <span className="logo-text">
              <strong>capitalmind</strong>
              <span className="premium">premium</span>
            </span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink 
            to="/" 
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={() => setIsMobileOpen(false)}
          >
            <span className="sidebar-icon">🏠</span>
            <span className="sidebar-text">Home</span>
          </NavLink>
        
        <NavLink 
          to="/portfolio" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="sidebar-icon">📈</span>
          <span className="sidebar-text">Portfolios</span>
        </NavLink>
        
        {/* Additional sidebar items matching the reference */}
        <div className="sidebar-link disabled">
          <span className="sidebar-icon">🧪</span>
          <span className="sidebar-text">Experimentals</span>
        </div>
        
        <div className="sidebar-link disabled">
          <span className="sidebar-icon">📚</span>
          <span className="sidebar-text">Slack Archives</span>
        </div>
        
        <div className="sidebar-link disabled">
          <span className="sidebar-icon">👥</span>
          <span className="sidebar-text">Refer a friend</span>
        </div>
        
        <div className="sidebar-link disabled">
          <span className="sidebar-icon">🎁</span>
          <span className="sidebar-text">Gift a subscription</span>
        </div>
        
        <div className="sidebar-link disabled">
          <span className="sidebar-icon">👤</span>
          <span className="sidebar-text">Account</span>
        </div>
      </nav>
    </aside>
    </>
  );
};

export default Sidebar;