import React from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import StudentForm from '../components/StudentForm';
import { useStudents } from '../context/StudentContext';
import colors from '../theme/colors';

export default function AddStudentScreen({ navigation }) {
  const { addStudent } = useStudents();
  const save = student => {
    addStudent(student);
    Alert.alert('Student added', 'The student record was saved.');
    navigation.goBack();
  };
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}><Header title="Add student" subtitle="Enter the student's information below." /><StudentForm onSubmit={save} /></ScrollView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 25 } });