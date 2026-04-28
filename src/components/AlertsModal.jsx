import React from 'react';
export const AlertsModal = ({ students, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="alerts-modal" onClick={e => e.stopPropagation()}>
      <div className="modal-header">
        <h2>Critical Alerts</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>
      <div className="modal-content">
        <p className="modal-desc">Students requiring support (Score &lt; 40%).</p>
        {students.length > 0 ? (
          <div className="alert-list">
            {students.map(s => (
              <div key={s.id} className="alert-item">
                <span className="alert-roll">#{s.rollNo}</span>
                <span className="alert-name">{s.name}</span>
                <span className="alert-score">{s.score}%</span>
              </div>
            ))}
          </div>
        ) : <div className="empty-alerts">✅<p>No students in the red zone.</p></div>}
      </div>
    </div>
  </div>
);