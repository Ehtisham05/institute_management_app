import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../components/SectionCard';
import { useAppData } from '../context/AppDataContext';

export function BatchesScreen() {
  const { batches, courses, loading } = useAppData();

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {batches.map((batch) => {
        const course = courses.find((item) => item.id === batch.courseId);
        return (
          <SectionCard
            key={batch.id}
            title={batch.batchName}
            subtitle={`${course?.title ?? 'Unknown Course'} • ${batch.timing}`}
          >
            <Text style={styles.row}>Start Date: {batch.startDate}</Text>
            <Text style={styles.row}>Seats: {batch.seats}</Text>
          </SectionCard>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc'
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc'
  },
  row: {
    marginTop: 7,
    color: '#334155'
  }
});
