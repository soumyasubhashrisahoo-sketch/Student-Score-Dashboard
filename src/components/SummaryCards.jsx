import React from 'react';
export const SummaryCards = ({ students }) => {
  const total = students.length;
  const avg = total > 0 ? Math.round(students.reduce((acc, curr) => acc + curr.score, 0) / total) : 0;
  const high = students.filter(s => s.score >= 80).length;
  const mid = students.filter(s => s.score >= 40 && s.score < 80).length;
  const low = students.filter(s => s.score < 40).length;

  return (
    <div className="summary-grid">
      <div className="main-stats-card">
        <div className="stat-box"><label>Overall Class Score</label><div className="value-group"><span className="big-value">{avg}%</span> 🏆</div></div>
        <div className="stat-box divider-left"><label>Work Assigned</label><div className="value-group"><span className="big-value">36</span> 💠</div></div>
      </div>
      <div className="status-cards">
        <div className="status-card green"><span className="status-avatar">🧒</span><span className="status-num">{high}</span></div>
        <div className="status-card yellow"><span className="status-avatar">👦</span><span className="status-num">{mid}</span></div>
        <div className="status-card orange"><span className="status-avatar">👧</span><span className="status-num">{low}</span></div>
      </div>
    </div>
  );
};
