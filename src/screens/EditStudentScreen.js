import React from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import StudentForm from '../components/StudentForm';
import { useStudents } from '../context/StudentContext';
import colors from '../theme/colors';

export default function EditStudentScreen({ route, navigation }) {
  const { students, updateStudent } = useStudents();
  const student = students.find(item => item.id === route.params.studentId);
  if (!student) return null;
  const save = values => {
    updateStudent(student.id, values);
    Alert.alert('Changes saved', 'The student record was updated.');
    navigation.goBack();
  };
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}><Header title="Edit student" subtitle="Update the student details." /><StudentForm initialValues={student} onSubmit={save} buttonLabel="Save changes" /></ScrollView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 25 } });