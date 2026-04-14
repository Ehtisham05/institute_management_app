import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useAttendance } from '../../attendance/useAttendance';
import { useBatches } from '../../batches/useBatches';
import { useStudents } from '../../students/useStudents';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { StatCard } from '../../../shared/components/StatCard';

export function TeacherDashboardScreen() {
  const { students } = useStudents();
  const { batches } = useBatches();
  const { insights } = useAttendance();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText variant="title">Teacher Dashboard</AppText>
        <AppText style={styles.subtitle}>Classroom performance and attendance insights</AppText>
        <View style={styles.row}>
          <StatCard label="Assigned Batches" value={`${batches.length}`} />
          <StatCard label="Students" value={`${students.length}`} />
        </View>
        <View style={styles.row}>
          <StatCard label="Average Attendance" value={`${insights.average}%`} />
          <StatCard label="Low Attention Alerts" value={`${insights.average < 75 ? 1 : 0}`} />
        </View>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10
  }
});
