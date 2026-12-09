import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function InfoRow({ label, value }) {
  return <View style={styles.row}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value || '—'}</Text></View>;
}
const styles = StyleSheet.create({
  row: { paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { color: colors.muted, fontSize: 12 },
  value: { color: colors.text, fontWeight: '600', marginTop: 4 }
});