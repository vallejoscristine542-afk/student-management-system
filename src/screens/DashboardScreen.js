import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import StudentCard from '../components/StudentCard';
import { useStudents } from '../context/StudentContext';
import { countBy } from '../utils/format';
import colors from '../theme/colors';

export default function DashboardScreen({ navigation }) {
  const { students } = useStudents();
  const courses = countBy(students, 'course');
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Header title="Dashboard" subtitle="A quick overview of your student records." />
      <View style={styles.stats}>
        <StatCard label="Total students" value={students.length} />
        <StatCard label="Courses represented" value={Object.keys(courses).length} accent={colors.success} />
      </View>
      <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Recently added</Text><Text style={styles.link} onPress={() => navigation.navigate('Students')}>View all</Text></View>
      {students.slice(0, 3).map(student => <StudentCard key={student.id} student={student} onPress={() => navigation.navigate('StudentDetails', { studentId: student.id })} />)}
      {students.length === 0 && <Text style={styles.empty}>Add a student to get started.</Text>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 25 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  link: { color: colors.primary, fontWeight: '700' },
  empty: { color: colors.muted, padding: 20, textAlign: 'center' }
});