import { NavLink } from 'react-router-dom';
import { Home, Activity, FileText, Stethoscope } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <Stethoscope className="logo-icon" size={32} />
        <h2 className="logo-text">Medivista</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Home size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/symptom-checker" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Activity size={20} />
          <span>Symptom Checker</span>
        </NavLink>
        <NavLink to="/vault" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <FileText size={20} />
          <span>Medical Vault</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p className="ai-badge">AI Powered</p>
      </div>
    </aside>
  );
};

export default Sidebar;
