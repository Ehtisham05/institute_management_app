import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SectionCard } from '../components/SectionCard';
import { useAppData } from '../context/AppDataContext';

export function CoursesScreen() {
  const { courses, loading } = useAppData();

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {courses.map((course) => (
        <SectionCard
          key={course.id}
          title={course.title}
          subtitle={`${course.duration} • ${course.fee}`}
        >
          <Text style={styles.desc}>{course.description}</Text>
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
  desc: {
    marginTop: 8,
    color: '#334155'
  }
});
