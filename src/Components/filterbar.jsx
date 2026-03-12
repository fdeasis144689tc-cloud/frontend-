import React from 'react';

const SubjectDetails = ({ subject, onBack }) => (
  <div className="details-view">
    <button className="login-btn" style={{width: '150px'}} onClick={onBack}>[ RETURN ]</button>
    <h2 className="glitch">{subject.code}: {subject.title}</h2>
    <div className="stat-card">
      <p>DESCRIPTION: {subject.desc}</p>
      <p>PREREQUISITES: {subject.preReq}</p>
      <p>COREQUISITES: {subject.coReq}</p>
      <p>CREDITS: {subject.units} UNITS</p>
    </div>
  </div>
);
export default SubjectDetails;