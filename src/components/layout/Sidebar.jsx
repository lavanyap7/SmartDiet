import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PieChart, 
  Utensils, 
  Activity, 
  Calendar,
  Leaf
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Nutrition', icon: <PieChart size={20} />, path: '/nutrition' },
    { name: 'Recipes', icon: <Utensils size={20} />, path: '/recipes' },
    { name: 'Tracker', icon: <Activity size={20} />, path: '/tracker' },
    { name: 'Weekly Plan', icon: <Calendar size={20} />, path: '/planner' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <Leaf className="logo-icon" size={28} fill="currentColor" />
        <span className="logo-text">SmartDiet</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">JD</div>
          <div className="user-info">
            <span className="user-name">John Doe</span>
            <span className="user-plan">Pro Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
