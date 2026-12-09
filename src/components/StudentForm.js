import React, { useState } from 'react';
import { Text, TextInput, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { validateStudent } from '../utils/validation';
import colors from '../theme/colors';

const fields = [
  ['name', 'Full name'], ['studentNumber', 'Student number'], ['course', 'Course / Program'],
  ['year', 'Year level'], ['email', 'Email address']
];
const empty = { name: '', studentNumber: '', course: '', year: '', email: '' };

export default function StudentForm({ initialValues = empty, onSubmit, buttonLabel = 'Save student' }) {
  const [form, setForm] = useState({ ...empty, ...initialValues });
  const [errors, setErrors] = useState({});
  const change = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = () => {
    const nextErrors = validateStudent(form);
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) onSubmit(form);
  };
  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      {fields.map(([key, label]) => (
        <View key={key} style={styles.field}>
          <Text style={styles.label}>{label}</Text>
          <TextInput value={form[key]} onChangeText={value => change(key, value)} placeholder={label} placeholderTextColor={colors.muted} style={[styles.input, errors[key] && styles.invalid]} autoCapitalize={key === 'email' ? 'none' : 'words'} keyboardType={key === 'email' ? 'email-address' : 'default'} />
          {!!errors[key] && <Text style={styles.error}>{errors[key]}</Text>}
        </View>
      ))}
      <Pressable style={styles.button} onPress={submit}><Text style={styles.buttonText}>{buttonLabel}</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  field: { marginBottom: 15 },
  label: { color: colors.text, fontWeight: '700', marginBottom: 7 },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 11, padding: 13, color: colors.text },
  invalid: { borderColor: colors.danger },
  error: { color: colors.danger, fontSize: 12, marginTop: 4 },
  button: { backgroundColor: colors.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 8, marginBottom: 30 },
  buttonText: { color: '#FFFFFF', fontWeight: '800' }
});