import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function StatCard({ label, value, accent = colors.primary }) {
  return (
    <View style={styles.card}>
      <View style={[styles.dot, { backgroundColor: accent }]} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.surface, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  dot: { width: 9, height: 9, borderRadius: 5, marginBottom: 12 },
  value: { fontSize: 25, fontWeight: '800', color: colors.text },
  label: { color: colors.muted, marginTop: 4, fontSize: 12 }
});