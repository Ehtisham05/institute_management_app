import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../components/SectionCard';
import { useAppData } from '../context/AppDataContext';

export function NewsEventsScreen() {
  const { newsEvents, loading } = useAppData();

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {newsEvents.map((item) => (
        <SectionCard
          key={item.id}
          title={item.title}
          subtitle={`${item.type.toUpperCase()} • ${item.date}`}
        >
          <Text style={styles.details}>{item.details}</Text>
        </SectionCard>
      ))}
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
  details: {
    marginTop: 8,
    color: '#334155'
  }
});
