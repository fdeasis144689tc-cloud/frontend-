import React from 'react';

const Dashboard = ({ programs, subjects }) => {
  const activePrograms = programs.filter(p => p.status === 'Active').length;
  const withPreReqs = subjects.filter(s => s.preReq !== 'None').length;

  return (
    <div className="module-container">
      <h2 className="glitch" data-text="SYSTEM_OVERVIEW">SYSTEM_OVERVIEW</h2>
      
      <section className="stats-grid">
        <div className="stat-card">
          <label>TOTAL_PROGRAMS</label>
          <div className="value">{programs.length}</div>
        </div>
        <div className="stat-card">
          <label>ACTIVE_PROGRAMS</label>
          <div className="value">{activePrograms}</div>
        </div>
        <div className="stat-card">
          <label>TOTAL_SUBJECTS</label>
          <div className="value">{subjects.length}</div>
        </div>
        <div className="stat-card">
          <label>WITH_PREREQUISITES</label>
          <div className="value">{withPreReqs}</div>
        </div>
      </section>

      <div className="recent-activity">
        <h3>[RECENT_ENTRIES]</h3>
        <ul>
          {subjects.slice(-3).map(s => (
            <li key={s.code}>NEW_SUBJECT_ADDED: {s.code} - {s.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;