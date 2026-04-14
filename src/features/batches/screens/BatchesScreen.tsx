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
import { useBatches } from '../useBatches';

export function BatchesScreen() {
  const { batches, loading, createBatch } = useBatches();
  const { showToast } = useToast();
  const [courseId, setCourseId] = useState('');
  const [batchName, setBatchName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [timing, setTiming] = useState('');
  const [seats, setSeats] = useState('');

  const onCreate = async () => {
    if (!courseId || !batchName || !startDate || !timing || !seats) {
      showToast('Fill all fields', 'error');
      return;
    }

    await createBatch({
      courseId,
      batchName,
      startDate,
      timing,
      seats: Number(seats),
      active: true
    });
    showToast('Batch created');
    setCourseId('');
    setBatchName('');
    setStartDate('');
    setTiming('');
    setSeats('');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Batches</AppText>
        <AppCard>
          <AppText variant="subtitle" style={styles.formTitle}>
            Create Batch
          </AppText>
          <AppInput value={courseId} onChangeText={setCourseId} placeholder="Course ID" />
          <AppInput value={batchName} onChangeText={setBatchName} placeholder="Batch Name" />
          <AppInput value={startDate} onChangeText={setStartDate} placeholder="Start date (YYYY-MM-DD)" />
          <AppInput value={timing} onChangeText={setTiming} placeholder="Timing" />
          <AppInput value={seats} onChangeText={setSeats} placeholder="Seats" keyboardType="number-pad" />
          <AppButton label="Save Batch" onPress={onCreate} />
        </AppCard>
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <FlatList
            data={batches}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <AppCard>
                <AppText variant="subtitle">{item.batchName}</AppText>
                <AppText>Course ID: {item.courseId}</AppText>
                <AppText>{item.timing}</AppText>
                <AppText>Seats: {item.seats}</AppText>
              </AppCard>
            )}
            ListEmptyComponent={<EmptyState title="No batches" subtitle="Create your first active batch" />}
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
  formTitle: {
    marginBottom: 8
  },
  list: {
    paddingBottom: 24
  }
});
