import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { student_id, full_name, course, year_level, date_registered } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      <Text>Student ID: {student_id}</Text>
      <Text>Full Name: {full_name}</Text>
      <Text>Course: {course}</Text>
      <Text>Year Level: {year_level}</Text>
      <Text>Date Registered: {date_registered}</Text>

      <View style={{ height: 16 }} />
      <Button title="Go Back to Form" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
});
