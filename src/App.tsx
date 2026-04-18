import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AIProfessor from './components/AIProfessor';
import Timetable from './components/Timetable';
import SubjectManager from './components/SubjectManager';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ai-professor" element={<AIProfessor />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/add-subjects" element={<SubjectManager />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

