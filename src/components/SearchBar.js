import React from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder="Search name, number, or course" placeholderTextColor={colors.muted} style={styles.input} />
    </View>
  );
}
import { Text } from 'react-native';
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 13, paddingHorizontal: 12, marginBottom: 15 },
  icon: { color: colors.muted, fontSize: 23, marginRight: 8 },
  input: { flex: 1, paddingVertical: 13, color: colors.text }
});