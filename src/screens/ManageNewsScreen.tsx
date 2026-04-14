import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '../context/AppDataContext';
import { scheduleLocalAnnouncement } from '../services/notifications';

export function ManageNewsScreen() {
  const { newsEvents, addNewsEvent, deleteNewsEvent } = useAppData();
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState<'news' | 'event'>('news');

  const onAdd = async () => {
    if (!title || !details || !date) {
      Alert.alert('Missing fields', 'Please fill all fields.');
      return;
    }

    try {
      await addNewsEvent({ title, details, date, type });
      await scheduleLocalAnnouncement(`New ${type}: ${title}`, details);

      setTitle('');
      setDetails('');
      setDate('');
      setType('news');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to publish item.';
      Alert.alert('Error', message);
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteNewsEvent(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete item.';
      Alert.alert('Error', message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Manage News & Events</Text>
      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Details" value={details} onChangeText={setDetails} />
      <TextInput style={styles.input} placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} />

      <View style={styles.switchRow}>
        <Pressable
          style={[styles.switchBtn, type === 'news' && styles.switchActive]}
          onPress={() => setType('news')}
        >
          <Text style={styles.switchText}>News</Text>
        </Pressable>
        <Pressable
          style={[styles.switchBtn, type === 'event' && styles.switchActive]}
          onPress={() => setType('event')}
        >
          <Text style={styles.switchText}>Event</Text>
        </Pressable>
      </View>

      <Pressable style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>Publish + Notify</Text>
      </Pressable>

      <View style={styles.list}>
        {newsEvents.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.row}>{item.type.toUpperCase()} • {item.date}</Text>
            <Pressable style={styles.deleteButton} onPress={() => onDelete(item.id)}>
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
  switchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10
  },
  switchBtn: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#ffffff'
  },
  switchActive: {
    backgroundColor: '#dbeafe',
    borderColor: '#1d4ed8'
  },
  switchText: {
    color: '#0f172a',
    fontWeight: '600'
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
