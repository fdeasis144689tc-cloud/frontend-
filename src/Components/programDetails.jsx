import React from 'react';

const ProgramDetails = ({ program, subjects, onBack }) => {
  const filtered = subjects.filter(s => s.programId === program.id);
  return (
    <div className="details-view">
      <button className="login-btn" style={{width: '150px'}} onClick={onBack}>[ BACK ]</button>
      <h2 className="neon-text">{program.name}</h2>
      <p>{program.description}</p>
      <div className="info-box">
        UNITS: {program.units} | DURATION: {program.duration}
      </div>
      <h3>CURRICULUM_OFFERINGS:</h3>
      <ul>{filtered.map(s => <li key={s.code}>{s.code} - {s.title}</li>)}</ul>
    </div>
  );
};
export default ProgramDetails;