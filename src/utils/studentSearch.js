export function searchStudents(students, query) {
  const term = query.trim().toLowerCase();
  if (!term) return students;
  return students.filter(student =>
    [student.name, student.studentNumber, student.course, student.year, student.email]
      .some(value => String(value || '').toLowerCase().includes(term))
  );
}