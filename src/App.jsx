import React, { useState } from 'react';
import './App.css';


import { mockPrograms, mockSubjects } from './data/mockData.js';


import Dashboard from './Components/Dashboard';
import ProgramList from './Components/programList';
import SubjectList from './Components/subjectList';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('DASHBOARD');

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="retro-wraapper">
        <div className="scanlines"></div>
        <div className="login-box">
          <div className="header">
            <h1 className="glitch" data-text="ENROLL_SYS_v1.0">ENROLL_SYS_v1.0</h1>
            <p className="subtitle">RESTRICTED_ACCESS // LEVEL_4</p>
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
            <button type="submit" className="login-btn">INITIATE_BOOT_SEQUENCE</button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard / Main App Screen
  return (
    <div className="dashboard-container">
      <div className="scanlines"></div>
      
      <aside className="sidebar">
        <h2 className="glitch" data-text="RAN_CORE">RAN_CORE</h2>
        <nav>
          <ul>
            <li 
              className={activeTab === 'DASHBOARD' ? 'active-nav' : ''} 
              onClick={() => setActiveTab('DASHBOARD')}
            >
              [01] DASHBOARD
            </li>
            <li 
              className={activeTab === 'PROGRAMS' ? 'active-nav' : ''} 
              onClick={() => setActiveTab('PROGRAMS')}
            >
              [02] PROGRAMS
            </li>
            <li 
              className={activeTab === 'SUBJECTS' ? 'active-nav' : ''} 
              onClick={() => setActiveTab('SUBJECTS')}
            >
              [03] SUBJECTS
            </li>
            <li onClick={() => setIsLoggedIn(false)}>[04] LOGOUT</li>
          </ul>
        </nav>
      </aside>

      <main className="content">
        <header className="status-header">
          <div className="status-bar">STATUS: <span className="online">ONLINE</span></div>
          <div className="breadcrumb">SYS_PATH: {activeTab}</div>
        </header>

        {/* Dynamic Content Switching */}
        <section className="module-viewport">
          {activeTab === 'DASHBOARD' && (
            <Dashboard programs={mockdata} subjects={mockSubjects} />
          )}
          {activeTab === 'PROGRAMS' && (
            <ProgramList programs={mockdata} subjects={mockSubjects} />
          )}
          {activeTab === 'SUBJECTS' && (
            <SubjectList subjects={mockSubjects} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;