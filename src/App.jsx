import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Header } from './components/Header';
import { AlertsModal } from './components/AlertsModal';
import { SummaryCards } from './components/SummaryCards';
import { StudentRow } from './components/StudentRow';
import { AddStudentForm } from './components/AddStudentForm';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Sabine Klein", rollNo: "101", score: 23 },
    { id: 2, name: "Dante Podenzana", rollNo: "102", score: 53 },
    { id: 3, name: "Susan Chan", rollNo: "103", score: 82 }
  ]);
  const [showAlerts, setShowAlerts] = useState(false);
  const failingStudents = students.filter(s => s.score < 40);

  return (
    <div className="app-shell">
      <Navbar />
      <div className="main-layout">
        <Header students={students} alertCount={failingStudents.length} onShowAlerts={() => setShowAlerts(true)} />
        <SummaryCards students={students} />
        <section className="proficiency-section">
          {students.map(s => (
            <StudentRow key={s.id} student={s} onUpdateScore={(id, v) => setStudents(students.map(st => st.id === id ? {...st, score: +v} : st))} onDelete={id => setStudents(students.filter(st => st.id !== id))} />
          ))}
        </section>
        <AddStudentForm onAddStudent={s => setStudents([...students, s])} />
      </div>
      {showAlerts && <AlertsModal students={failingStudents} onClose={() => setShowAlerts(false)} />}
    </div>
  );
}