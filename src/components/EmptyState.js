import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function EmptyState({ title = 'No students found', message = 'Try changing your search.' }) {
  return <View style={styles.wrap}><Text style={styles.icon}>○</Text><Text style={styles.title}>{title}</Text><Text style={styles.message}>{message}</Text></View>;
}
const styles = StyleSheet.create({
  wrap: { alignItems: 'center', padding: 35 },
  icon: { color: colors.primary, fontSize: 38, marginBottom: 8 },
  title: { color: colors.text, fontWeight: '700', fontSize: 16 },
  message: { color: colors.muted, marginTop: 5, textAlign: 'center' }
});