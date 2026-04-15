import { Activity, Moon, HeartPulse, BrainCircuit } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Preventive Health Dashboard</h1>
        <p className="subtitle">Your weekly health insights and AI-driven recommendations.</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card glass-panel">
          <div className="metric-icon bg-blue-light">
            <HeartPulse size={24} color="var(--primary-blue)" />
          </div>
          <div className="metric-info">
            <h3>Health Score</h3>
            <p className="value">85<span className="unit">/100</span></p>
            <p className="trend positive">↑ 2% from last week</p>
          </div>
        </div>
        
        <div className="metric-card glass-panel">
          <div className="metric-icon bg-indigo">
            <Moon size={24} color="var(--primary-blue)" />
          </div>
          <div className="metric-info">
            <h3>Avg Sleep</h3>
            <p className="value">6.5<span className="unit">hrs</span></p>
            <p className="trend negative">↓ 1hr (Needs attention)</p>
          </div>
        </div>

        <div className="metric-card glass-panel">
          <div className="metric-icon bg-cyan">
            <Activity size={24} color="var(--primary-blue)" />
          </div>
          <div className="metric-info">
            <h3>Daily Steps</h3>
            <p className="value">8,432</p>
            <p className="trend positive">On track</p>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="ai-insights-panel glass-panel">
          <div className="panel-header">
            <BrainCircuit color="var(--accent-blue)" size={24} />
            <h2>AI Preventive Suggestions</h2>
          </div>
          <div className="insight-list">
            <div className="insight-item priority-high">
              <div className="insight-indicator"></div>
              <div className="insight-content">
                <h4>Sleep Deprivation Detected</h4>
                <p>Your sleep has dropped below 7 hours for 3 consecutive days. This increases risk of fatigue and weakened immunity.</p>
                <button className="text-btn">View sleep routine tips →</button>
              </div>
            </div>
            
            <div className="insight-item priority-medium">
              <div className="insight-indicator"></div>
              <div className="insight-content">
                <h4>Hydration Check</h4>
                <p>Based on your activity level today, ensure you drink at least 2.5L of water.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="recent-activity-panel glass-panel">
          <h2>Recent Activity</h2>
          <div className="activity-placeholder">
            <div className="chart-mockup">
               {/* Decorative bars */}
               <div className="bar" style={{height: '60%'}}></div>
               <div className="bar" style={{height: '40%'}}></div>
               <div className="bar" style={{height: '80%'}}></div>
               <div className="bar" style={{height: '50%'}}></div>
               <div className="bar" style={{height: '90%'}}></div>
               <div className="bar" style={{height: '70%'}}></div>
               <div className="bar" style={{height: '65%'}}></div>
            </div>
            <p>Weekly Activity Overview</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
