import React, { useMemo } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useAppTheme } from '../../../core/theme/useAppTheme';
import { useAttendance } from '../../attendance/useAttendance';
import { useBatches } from '../../batches/useBatches';
import { useFees } from '../../fees/useFees';
import { useStudents } from '../../students/useStudents';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { StatCard } from '../../../shared/components/StatCard';
import { formatCurrency } from '../../../shared/utils/formatters';

export function AdminDashboardScreen() {
  const theme = useAppTheme();
  const { students } = useStudents();
  const { batches } = useBatches();
  const { summary } = useFees();
  const { insights } = useAttendance();

  const data = useMemo(
    () => ({
      labels: ['Students', 'Revenue', 'Batches', 'Attend'],
      datasets: [
        {
          data: [
            students.length || 0,
            Math.max(Math.round(summary.totalPaid / 1000), 1),
            batches.filter((batch) => batch.active).length || 0,
            insights.average || 0
          ]
        }
      ]
    }),
    [batches, insights.average, students.length, summary.totalPaid]
  );

  const chartWidth = Math.max(Dimensions.get('window').width - 32, 320);

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText variant="title">Admin Analytics</AppText>
        <AppText style={[styles.subtitle, { color: theme.colors.subText }]}>
          Real-time institute health and growth metrics
        </AppText>

        <View style={styles.row}>
          <StatCard label="Total Students" value={`${students.length}`} />
          <StatCard label="Active Batches" value={`${batches.filter((item) => item.active).length}`} />
        </View>
        <View style={styles.row}>
          <StatCard label="Revenue" value={formatCurrency(summary.totalPaid)} />
          <StatCard label="Pending Fees" value={`${summary.pending}`} />
        </View>

        <View style={styles.chartWrap}>
          <LineChart
            width={chartWidth}
            height={220}
            data={data}
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: theme.colors.card,
              backgroundGradientFrom: theme.colors.card,
              backgroundGradientTo: theme.colors.card,
              decimalPlaces: 0,
              color: () => theme.colors.primary,
              labelColor: () => theme.colors.subText
            }}
            bezier
            style={styles.chart}
          />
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
    marginBottom: 14
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10
  },
  chartWrap: {
    marginTop: 10
  },
  chart: {
    borderRadius: 16
  }
});
