import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function AddButton({ onPress, label = '+ Add student' }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}><Text style={styles.text}>{label}</Text></Pressable>;
}
const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 13, paddingHorizontal: 18, alignItems: 'center' },
  text: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 }
});