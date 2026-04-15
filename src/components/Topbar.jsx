import { Bell, User } from 'lucide-react';
import './Topbar.css';

const Topbar = () => {
  return (
    <header className="topbar glass-panel">
      <div className="topbar-search">
        <input type="text" placeholder="Search Medivista..." className="search-input" />
      </div>
      <div className="topbar-actions">
        <button className="action-btn">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <p className="user-name">Alex M.</p>
            <p className="user-status">Feeling Good</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
