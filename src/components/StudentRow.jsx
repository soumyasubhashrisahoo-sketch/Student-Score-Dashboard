import React from 'react';
export const StudentRow = ({ student, onUpdateScore, onDelete }) => {
  const score = student.score;
  let theme = score >= 80 ? 'green' : score >= 40 ? 'yellow' : 'red';
  return (
    <div className={`proficiency-row ${theme}`}>
      <div className="prof-cell roll-cell"><span className="roll-badge">#{student.rollNo}</span></div>
      <div className="prof-cell user-info"><div className="prof-avatar">{student.name.charAt(0)}</div><span className="prof-name">{student.name}</span></div>
      <div className="prof-cell score-cell">
        <div className="update-score-container">
          <div className="progress-bar-bg"><div className={`progress-fill ${theme}`} style={{ width: `${score}%` }}></div></div>
          <div className="score-input-wrapper">
            <input type="number" className="explicit-score-input" value={score} onChange={(e) => onUpdateScore(student.id, e.target.value)} />
            <span className="percent-symbol">%</span>
          </div>
        </div>
      </div>
      <div className="prof-cell metric-cell"><span className="bubble red">{Math.max(0, 40 - score)}</span></div>
      <div className="prof-cell metric-cell"><span className="bubble yellow">{100 - score}</span></div>
      <div className="prof-cell metric-cell"><span className="bubble green">{Math.floor(score / 2)}</span></div>
      <div className="prof-cell action-cell"><button className="row-delete" onClick={() => onDelete(student.id)}>✕</button></div>
    </div>
  );
};