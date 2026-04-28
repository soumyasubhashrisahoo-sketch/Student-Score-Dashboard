import React from 'react';
export const Header = ({ students, alertCount, onShowAlerts }) => (
  <div className="dashboard-header">
    <div className="header-main">
      <h1>Dashboard</h1>
      <div className="class-selector"><span>🛡️</span> <span>Class A</span> <span>⌄</span></div>
      <div className="avatar-stack">
        {students.slice(0, 5).map((s, i) => (
          <div key={s.id} className="mini-avatar" style={{zIndex: 10-i}}>{s.name.charAt(0)}</div>
        ))}
        {students.length > 5 && <div className="avatar-count">+{students.length - 5}</div>}
      </div>
    </div>
    <div className="header-actions">
      <button className="alerts-btn" onClick={onShowAlerts}>
        Alerts <span className={`alert-count ${alertCount > 0 ? 'active' : ''}`}>{alertCount}</span>
      </button>
      <button className="grid-btn">⬚</button>
    </div>
  </div>
);