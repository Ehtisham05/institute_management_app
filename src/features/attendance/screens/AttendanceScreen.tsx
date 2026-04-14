import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppInput } from '../../../shared/components/AppInput';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { EmptyState } from '../../../shared/components/EmptyState';
import { SkeletonRow } from '../../../shared/components/SkeletonRow';
import { useToast } from '../../../shared/components/ToastProvider';
import { useAuth } from '../../auth/context/AuthContext';
import { useAttendance } from '../useAttendance';

export function AttendanceScreen() {
  const { records, loading, insights, markAttendance } = useAttendance();
  const { showToast } = useToast();
  const { user } = useAuth();
  const [studentId, setStudentId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [date, setDate] = useState('');

  const mark = async (status: 'present' | 'absent') => {
    if (!studentId || !batchId || !date || !user) {
      showToast('Fill student, batch and date', 'error');
      return;
    }
    await markAttendance({
      studentId,
      batchId,
      date,
      status,
      markedBy: user.uid
    });
    showToast(`Marked ${status}`);
    setStudentId('');
    setBatchId('');
    setDate('');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Attendance</AppText>
        <AppText style={styles.subtitle}>Average Attendance: {insights.average}%</AppText>
        <AppCard>
          <AppText variant="subtitle" style={styles.formTitle}>
            Mark Daily Attendance
          </AppText>
          <AppInput value={studentId} onChangeText={setStudentId} placeholder="Student ID" />
          <AppInput value={batchId} onChangeText={setBatchId} placeholder="Batch ID" />
          <AppInput value={date} onChangeText={setDate} placeholder="Date (YYYY-MM-DD)" />
          <View style={styles.row}>
            <View style={styles.btn}>
              <AppButton label="Present" tone="accent" onPress={() => mark('present')} />
            </View>
            <View style={styles.btn}>
              <AppButton label="Absent" tone="danger" onPress={() => mark('absent')} />
            </View>
          </View>
        </AppCard>

        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <FlatList
            data={records}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <AppCard>
                <AppText variant="subtitle">{item.studentId}</AppText>
                <AppText>
                  {item.date} - {item.status.toUpperCase()}
                </AppText>
                <AppText>Batch: {item.batchId}</AppText>
              </AppCard>
            )}
            ListEmptyComponent={<EmptyState title="No attendance marked" subtitle="Use the form above to mark daily attendance" />}
            contentContainerStyle={styles.list}
          />
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 10
  },
  formTitle: {
    marginBottom: 8
  },
  row: {
    flexDirection: 'row',
    gap: 8
  },
  btn: {
    flex: 1
  },
  list: {
    paddingBottom: 24
  }
});
