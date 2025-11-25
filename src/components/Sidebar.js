import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { id: 'traction', label: 'Traction', icon: '📊' },
    { id: 'scout', label: 'Scout', icon: '🔍', active: true },
    { id: 'brain', label: 'Brain', icon: '🧠' },
    { id: 'tips', label: 'Tips', icon: '💡' },
    { id: 'campaigns', label: 'Campaigns', icon: '📢' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-text">fn7</span>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <div 
            key={item.id} 
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

