import React from 'react';

const ProgramCard = ({ program, onClick }) => (
  <div className="stat-card clickable" onClick={() => onClick(program)}>
    <h3 style={{ color: 'var(--neon-pink)' }}>{program.code}</h3>
    <p>{program.name}</p>
    <div className="badge-sem">{program.status}</div>
  </div>
);
export default ProgramCard;