import React from 'react';
import { Alert, Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import Header from '../components/Header';
import { useStudents } from '../context/StudentContext';
import { getInitials } from '../utils/format';
import colors from '../theme/colors';

export default function StudentDetailsScreen({ route, navigation }) {
  const { students, deleteStudent } = useStudents();
  const student = students.find(item => item.id === route.params.studentId);
  if (!student) return <View style={styles.page}><Text>Student record not found.</Text></View>;
  const remove = () => Alert.alert('Delete student?', 'This action cannot be undone.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => { deleteStudent(student.id); navigation.goBack(); } }
  ]);
  const rows = [['Student number', student.studentNumber], ['Course', student.course], ['Year level', student.year], ['Email', student.email]];
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Header title="Student details" subtitle="View the complete student record." />
      <View style={styles.profile}><View style={styles.avatar}><Text style={styles.initials}>{getInitials(student.name)}</Text></View><Text style={styles.name}>{student.name}</Text></View>
      <View style={styles.panel}>{rows.map(([label, value]) => <View key={label} style={styles.row}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View>)}</View>
      <Pressable style={styles.edit} onPress={() => navigation.navigate('EditStudent', { studentId: student.id })}><Text style={styles.editText}>Edit student</Text></Pressable>
      <Pressable style={styles.delete} onPress={remove}><Text style={styles.deleteText}>Delete student</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 25 },
  profile: { alignItems: 'center', padding: 25, backgroundColor: colors.surface, borderRadius: 16, marginBottom: 15 },
  avatar: { width: 70, height: 70, borderRadius: 22, backgroundColor: colors.softBlue, alignItems: 'center', justifyContent: 'center' },
  initials: { color: colors.primary, fontSize: 23, fontWeight: '800' }, name: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 12 },
  panel: { backgroundColor: colors.surface, borderRadius: 15, paddingHorizontal: 15 },
  row: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { color: colors.muted, fontSize: 12 }, value: { color: colors.text, fontWeight: '600', marginTop: 4 },
  edit: { backgroundColor: colors.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  editText: { color: '#fff', fontWeight: '800' }, delete: { padding: 15, alignItems: 'center' }, deleteText: { color: colors.danger, fontWeight: '700' }
});