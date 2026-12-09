import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { getInitials } from '../utils/format';
import colors from '../theme/colors';

export default function StudentCard({ student, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.avatar}><Text style={styles.initials}>{getInitials(student.name)}</Text></View>
      <View style={styles.info}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.meta}>{student.studentNumber} · {student.year}</Text>
        <Text style={styles.course}>{student.course}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 14, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  avatar: { width: 45, height: 45, borderRadius: 14, backgroundColor: colors.softBlue, alignItems: 'center', justifyContent: 'center' },
  initials: { color: colors.primary, fontWeight: '800' },
  info: { flex: 1, marginLeft: 12 },
  name: { color: colors.text, fontWeight: '700', fontSize: 15 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 3 },
  course: { color: colors.muted, fontSize: 12, marginTop: 2 },
  arrow: { color: colors.muted, fontSize: 25, paddingHorizontal: 5 }
});