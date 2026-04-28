import React from 'react';
export const Navbar = () => (
  <nav className="top-nav">
    <div className="nav-left">
      <div className="nav-logo">
        <span className="dot red"></span><span className="dot yellow"></span>
        <span className="dot green"></span><span className="dot blue"></span>
      </div>
      <div className="nav-links">
        <span className="active">Dashboard</span>
        <span>Prepare</span><span>Teach</span><span>Assess</span><span>Monitor</span>
      </div>
    </div>
    <div className="nav-right">
      <span className="nav-icon">❤️</span>
      <span className="nav-icon">🔔<small>9</small></span>
      <div className="user-profile">👩‍🏫</div>
    </div>
  </nav>
);