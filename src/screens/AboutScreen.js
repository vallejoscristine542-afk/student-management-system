import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import colors from '../theme/colors';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Header title="About this app" subtitle="Student Management System" />
      <Text style={styles.heading}>Purpose</Text>
      <Text style={styles.body}>This beginner-friendly project demonstrates how a mobile app can organize basic student information using React Native, reusable components, and shared application state.</Text>
      <Text style={styles.heading}>Learning topics</Text>
      <Text style={styles.body}>Components, props, state, context, navigation, list rendering, form validation, and basic CRUD operations.</Text>
      <Text style={styles.note}>Demo only: do not enter sensitive or real student information.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 25 },
  heading: { color: colors.text, fontWeight: '800', fontSize: 17, marginTop: 15, marginBottom: 7 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22 },
  note: { color: colors.danger, marginTop: 22, lineHeight: 20 }
});