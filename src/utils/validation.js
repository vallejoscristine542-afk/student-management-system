export function validateStudent(student) {
  const errors = {};
  if (!student.name?.trim()) errors.name = 'Full name is required.';
  if (!student.studentNumber?.trim()) errors.studentNumber = 'Student number is required.';
  if (!student.course?.trim()) errors.course = 'Course is required.';
  if (!student.year?.trim()) errors.year = 'Year level is required.';
  if (!student.email?.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) errors.email = 'Enter a valid email address.';
  return errors;
}