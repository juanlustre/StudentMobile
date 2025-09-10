import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student_id, setStudentId] = useState('');
  const [full_name, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setYearLevel] = useState('');

  const onSubmit = () => {
    if (!student_id || !full_name || !course || !year_level) return;
    navigation.navigate('Confirmation', {
      student_id,
      full_name,
      course,
      year_level: Number(year_level),
      date_registered: new Date().toISOString().slice(0,10),
    });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>Student Record Form</Text>

      <TextInput placeholder="Student ID" value={student_id} onChangeText={setStudentId} style={styles.input} />
      <TextInput placeholder="Full Name" value={full_name} onChangeText={setFullName} style={styles.input} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={styles.input} />
      <TextInput placeholder="Year Level (1-5)" value={year_level} onChangeText={setYearLevel} keyboardType="number-pad" style={styles.input} />

      <Button title="Submit" onPress={onSubmit} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
});

