
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Teacher from './teacher/Teacher';

import React from 'react'
import App from './App.jsx'
import CoursesPage from './teacher/Courses';
import GradesPage from './teacher/Grades';
import HomeworkPage from './teacher/Homework';
import StudentsPage from './teacher/Student';
import StudentDashboard from './student/Student';
import LoginPage from './components/login/Login';

import StudentHomeworkPage from './student/Homework';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="teacher" element={<Teacher />} />
      <Route path="teacher/courses" element={<CoursesPage />} />
      <Route path="/teacher/grades" element={<GradesPage />} />
      <Route path="/teacher/homework" element={<HomeworkPage />} />
      <Route path="/teacher/students" element={<StudentsPage />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/homework" element={<StudentHomeworkPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  </BrowserRouter>,
)
