import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useAttendance } from '../../attendance/useAttendance';
import { useCourses } from '../../courses/useCourses';
import { useFees } from '../../fees/useFees';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { StatCard } from '../../../shared/components/StatCard';
import { formatCurrency } from '../../../shared/utils/formatters';

export function StudentDashboardScreen() {
  const { courses } = useCourses();
  const { summary } = useFees();
  const { insights } = useAttendance();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText variant="title">Student Dashboard</AppText>
        <AppText style={styles.subtitle}>Your learning, fees, and attendance overview</AppText>
        <View style={styles.row}>
          <StatCard label="Enrolled Courses" value={`${courses.length}`} />
          <StatCard label="Attendance" value={`${insights.average}%`} />
        </View>
        <View style={styles.row}>
          <StatCard label="Paid" value={formatCurrency(summary.totalPaid)} />
          <StatCard label="Balance" value={formatCurrency(summary.totalBalance)} />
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
