import React, { createContext, useContext, useMemo, useState } from 'react';
import sampleStudents from '../data/sampleStudents';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(sampleStudents);

  const addStudent = student => {
    setStudents(current => [{ ...student, id: String(Date.now()) }, ...current]);
  };
  const updateStudent = (id, changes) => {
    setStudents(current => current.map(student => student.id === id ? { ...student, ...changes } : student));
  };
  const deleteStudent = id => {
    setStudents(current => current.filter(student => student.id !== id));
  };

  const value = useMemo(() => ({ students, addStudent, updateStudent, deleteStudent }), [students]);
  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) throw new Error('useStudents must be used inside StudentProvider');
  return context;
}