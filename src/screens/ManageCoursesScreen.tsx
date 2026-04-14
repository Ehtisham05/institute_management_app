import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '../context/AppDataContext';

export function ManageCoursesScreen() {
  const { courses, addCourse, deleteCourse } = useAppData();
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [fee, setFee] = useState('');
  const [description, setDescription] = useState('');

  const onAdd = async () => {
    if (!title || !duration || !fee || !description) {
      Alert.alert('Missing fields', 'Please fill all fields.');
      return;
    }

    try {
      await addCourse({ title, duration, fee, description });
      setTitle('');
      setDuration('');
      setFee('');
      setDescription('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add course.';
      Alert.alert('Error', message);
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteCourse(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete course.';
      Alert.alert('Error', message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Manage Courses</Text>
      <TextInput style={styles.input} placeholder="Course title" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Duration" value={duration} onChangeText={setDuration} />
      <TextInput style={styles.input} placeholder="Fee" value={fee} onChangeText={setFee} />
      <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} />
      <Pressable style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>Add Course</Text>
      </Pressable>

      <View style={styles.list}>
        {courses.map((course) => (
          <View key={course.id} style={styles.card}>
            <Text style={styles.cardTitle}>{course.title}</Text>
            <Text style={styles.cardRow}>{course.duration} • {course.fee}</Text>
            <Pressable style={styles.deleteButton} onPress={() => onDelete(course.id)}>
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
    marginBottom: 10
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
  cardRow: {
    marginTop: 6,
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
