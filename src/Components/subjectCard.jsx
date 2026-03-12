import React from 'react';

const SubjectCard = ({ subject, onClick }) => (
  <tr className="clickable-row" onClick={() => onClick(subject)}>
    <td>{subject.code}</td>
    <td>{subject.title}</td>
    <td>{subject.units}</td>
    <td><span className="badge-sem">{subject.term}</span></td>
  </tr>
);
export default SubjectCard;