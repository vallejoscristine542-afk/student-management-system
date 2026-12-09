import React, { useMemo, useState } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import StudentCard from '../components/StudentCard';
import EmptyState from '../components/EmptyState';
import AddButton from '../components/AddButton';
import { useStudents } from '../context/StudentContext';
import colors from '../theme/colors';

export default function StudentsScreen({ navigation }) {
  const { students } = useStudents();
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => students.filter(student => [student.name, student.studentNumber, student.course].join(' ').toLowerCase().includes(query.toLowerCase())), [students, query]);
  return (
    <View style={styles.page}>
      <Header title="Students" subtitle={students.length + ' student records'} />
      <SearchBar value={query} onChangeText={setQuery} />
      <AddButton onPress={() => navigation.navigate('AddStudent')} />
      <FlatList style={styles.list} data={filtered} keyExtractor={item => item.id} renderItem={({ item }) => <StudentCard student={item} onPress={() => navigation.navigate('StudentDetails', { studentId: item.id })} />} ListEmptyComponent={<EmptyState title={query ? 'No matching students' : 'No students yet'} message={query ? 'Try a different search term.' : 'Add a student to get started.'} />} keyboardShouldPersistTaps="handled" />
    </View>
  );
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background, padding: 20, paddingTop: 25 }, list: { marginTop: 15 } });