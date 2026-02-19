import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true); // Redirects to Dashboard logic
  };

  if (isLoggedIn) {
    return (
      <div className="dashboard-container">
        <aside className="sidebar">
          <h2 className="glitch" data-text="RAN">RAN</h2>
          <nav>
            <ul>
              <li>[01] DASHBOARD</li>
              <li>[02] STUDENTS</li>
              <li>[03] COURSES</li>
              <li>[04] SETTINGS</li>
            </ul>
          </nav>
        </aside>
        <main className="content">
          <header>
            <div className="status-bar">SYSTEM_STATUS: <span className="online">ONLINE</span></div>
            <div className="weather-widget">TEMP: 31°C // HUMIDITY: 80%</div>
          </header>
          <section className="stats-grid">
            <div className="stat-card">TOTAL_STUDENTS: 1,240</div>
            <div className="stat-card">ACTIVE_COURSES: 45</div>
            <div className="stat-card">PENDING_ENROLL: 12</div>
          </section>
          <div className="chart-placeholder">
             {/* Realistic charts would go here using Recharts */}
             [ ENROLLMENT_TREND_GRAPH_LOADING... ]
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="retro-wrapper">
      <div className="scanlines"></div>
      <div className="login-box">
        <div className="header">
          <h1 className="glitch" data-text="ENROLLMENTSYSTEM_LOGIN">ENROLLMENTSYSTEM_LOGIN</h1>
          <p className="subtitle">RESTRICTED ACCESS // LEVEL 4</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>IDENT_ID</label>
            <input type="text" placeholder="USERNAME" required />
          </div>
          
          <div className="input-group">
            <label>ACCESS_KEY</label>
            <input type="password" placeholder="********" required />
          </div>
          
          <button type="submit" className="login-btn">
            INITIATE_BOOT_SEQUENCE
          </button>
        </form>
        
        <div className="footer-info">
          <span>PORT_8000: OPEN</span>
          <span className="blink">CURSOR_</span>
        </div>
      </div>
    </div>
  );
}

export default App;