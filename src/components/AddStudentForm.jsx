import React, { useState } from 'react';
export const AddStudentForm = ({ onAddStudent }) => {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [score, setScore] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    onAddStudent({ id: Date.now(), name, rollNo, score: parseInt(score) });
    setName(''); setRollNo(''); setScore('');
  };
  return (
    <div className="add-record-card">
      <h3>Register New Student</h3>
      <form onSubmit={handleSubmit} className="quick-form">
        <input placeholder="Roll No" value={rollNo} onChange={e => setRollNo(e.target.value)} required />
        <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
        <input type="number" placeholder="Score" value={score} onChange={e => setScore(e.target.value)} required />
        <button type="submit">Add Record</button>
      </form>
    </div>
  );
};