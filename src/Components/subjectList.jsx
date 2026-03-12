import React, { useState } from 'react';

const SubjectList = ({ subjects }) => {
  const [search, setSearch] = useState('');
  const [filterSem, setFilterSem] = useState('ALL');

  const filtered = subjects.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase());
    const matchesSem = filterSem === 'ALL' || s.term === filterSem;
    return matchesSearch && matchesSem;
  });

  return (
    <div className="module-container">
      <h2 className="glitch" data-text="SUBJECT_OFFERINGS">SUBJECT_OFFERINGS</h2>
      
      <div className="filter-bar">
        <input 
          type="text" 
          placeholder="SEARCH_BY_CODE_OR_TITLE..." 
          onChange={(e) => setSearch(e.target.value)}
          className="retro-input"
        />
        <select onChange={(e) => setFilterSem(e.target.value)} className="retro-input">
          <option value="ALL">ALL_SEMESTERS</option>
          <option value="First Semester">1ST_SEM</option>
          <option value="Second Semester">2ND_SEM</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>CODE</th>
            <th>TITLE</th>
            <th>UNITS</th>
            <th>TERM</th>
            <th>PRE_REQ</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(sub => (
            <tr key={sub.code}>
              <td>{sub.code}</td>
              <td>{sub.title}</td>
              <td>{sub.units}</td>
              <td>
                <span className={sub.term.includes('First') ? 'badge-sem' : 'badge-sem badge-term'}>
                  {sub.term}
                </span>
              </td>
              <td>{sub.preReq === 'None' ? <span className="dim">NONE</span> : sub.preReq}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubjectList;