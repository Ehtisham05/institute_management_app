import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '../context/AppDataContext';

export function ManageBatchesScreen() {
  const { batches, courses, addBatch, deleteBatch } = useAppData();
  const [courseId, setCourseId] = useState('');
  const [batchName, setBatchName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [timing, setTiming] = useState('');
  const [seats, setSeats] = useState('20');

  const onAdd = async () => {
    if (!courseId || !batchName || !startDate || !timing || !seats) {
      Alert.alert('Missing fields', 'Please fill all fields.');
      return;
    }

    try {
      await addBatch({
        courseId,
        batchName,
        startDate,
        timing,
        seats: Number(seats)
      });

      setCourseId('');
      setBatchName('');
      setStartDate('');
      setTiming('');
      setSeats('20');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add batch.';
      Alert.alert('Error', message);
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteBatch(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete batch.';
      Alert.alert('Error', message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Manage Batches</Text>
      <Text style={styles.help}>Use course ID from list below (example: courseDocId).</Text>
      <TextInput style={styles.input} placeholder="Course ID" value={courseId} onChangeText={setCourseId} />
      <TextInput style={styles.input} placeholder="Batch name" value={batchName} onChangeText={setBatchName} />
      <TextInput style={styles.input} placeholder="Start date (YYYY-MM-DD)" value={startDate} onChangeText={setStartDate} />
      <TextInput style={styles.input} placeholder="Timing" value={timing} onChangeText={setTiming} />
      <TextInput style={styles.input} placeholder="Seats" value={seats} onChangeText={setSeats} keyboardType="number-pad" />
      <Pressable style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>Add Batch</Text>
      </Pressable>

      <View style={styles.list}>
        <Text style={styles.sectionTitle}>Course IDs</Text>
        {courses.map((course) => (
          <Text key={course.id} style={styles.row}>
            {course.id} {'->'} {course.title}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Existing Batches</Text>
        {batches.map((batch) => (
          <View key={batch.id} style={styles.card}>
            <Text style={styles.cardTitle}>{batch.batchName}</Text>
            <Text style={styles.row}>{batch.startDate} • {batch.timing}</Text>
            <Pressable style={styles.deleteButton} onPress={() => onDelete(batch.id)}>
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc'
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6
  },
  help: {
    marginBottom: 10,
    color: '#475569'
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10
  },
  addButton: {
    backgroundColor: '#166534',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center'
  },
  addText: {
    color: '#ffffff',
    fontWeight: '700'
  },
  list: {
    marginTop: 16,
    gap: 10
  },
  sectionTitle: {
    fontWeight: '700',
    color: '#0f172a'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12
  },
  cardTitle: {
    fontWeight: '700',
    color: '#0f172a'
  },
  row: {
    marginTop: 4,
    color: '#475569'
  },
  deleteButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#b91c1c',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8
  },
  deleteText: {
    color: '#ffffff'
  }
});
