import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppData } from '../context/AppDataContext';

export function AdminDashboardScreen() {
  const { courses, batches, newsEvents, loading } = useAppData();

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Admin Dashboard</Text>
      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Courses</Text>
          <Text style={styles.cardCount}>{courses.length}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Batches</Text>
          <Text style={styles.cardCount}>{batches.length}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>News/Events</Text>
          <Text style={styles.cardCount}>{newsEvents.length}</Text>
        </View>
      </View>
      <Text style={styles.note}>Admin can create/delete courses, batches, and announcements.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc'
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12
  },
  grid: {
    gap: 10
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16
  },
  cardTitle: {
    color: '#334155',
    fontWeight: '600'
  },
  cardCount: {
    marginTop: 4,
    color: '#1d4ed8',
    fontSize: 28,
    fontWeight: '800'
  },
  note: {
    marginTop: 14,
    color: '#475569'
  }
});
