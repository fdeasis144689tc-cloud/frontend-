import React, { useState } from 'react';

const ProgramList = ({ programs, subjects }) => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  if (selectedProgram) {
    const programSubjects = subjects.filter(s => s.programId === selectedProgram.id);

    return (
      <div className="details-view">
        <button className="login-btn" onClick={() => setSelectedProgram(null)}>
          {`<< BACK_TO_LIST`}
        </button>
        <h2 className="neon-text">{selectedProgram.name} ({selectedProgram.code})</h2>
        <div className="info-box">
          <p>TYPE: {selectedProgram.type}</p>
          <p>DURATION: {selectedProgram.duration}</p>
          <p>TOTAL_UNITS: {selectedProgram.units}</p>
          <p>STATUS: <span className="online">{selectedProgram.status}</span></p>
        </div>
        
        <h3>CURRICULUM_STRUCTURE:</h3>
        <div className="year-level-grid">
          {/* Example grouping by 1st year */}
          <div className="year-block">
            <h4>[ LEVEL_01 ]</h4>
            {programSubjects.map(s => <div key={s.code} className="subject-tag">{s.code}</div>)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="list-view">
      <h2 className="glitch" data-text="PROGRAM_OFFERINGS">PROGRAM_OFFERINGS</h2>
      <div className="grid-container">
        {programs.map(prog => (
          <div key={prog.id} className="stat-card clickable" onClick={() => setSelectedProgram(prog)}>
            <h3>{prog.code}</h3>
            <p>{prog.name}</p>
            <span className="badge-sem">{prog.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramList;