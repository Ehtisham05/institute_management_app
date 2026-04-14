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
import { formatCurrency } from '../../../shared/utils/formatters';
import { useCourses } from '../useCourses';

export function CoursesScreen() {
  const { courses, loading, createCourse } = useCourses();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [fee, setFee] = useState('');
  const [description, setDescription] = useState('');

  const onCreate = async () => {
    if (!title || !duration || !fee || !description) {
      showToast('All fields are required', 'error');
      return;
    }
    await createCourse({
      title,
      duration,
      fee: Number(fee),
      description,
      materialLinks: []
    });
    setTitle('');
    setDuration('');
    setFee('');
    setDescription('');
    showToast('Course created');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Courses</AppText>
        <AppCard>
          <AppText variant="subtitle" style={styles.formTitle}>
            Create Course
          </AppText>
          <AppInput value={title} onChangeText={setTitle} placeholder="Course title" />
          <AppInput value={duration} onChangeText={setDuration} placeholder="Duration (e.g 4 months)" />
          <AppInput value={fee} onChangeText={setFee} placeholder="Fee" keyboardType="number-pad" />
          <AppInput value={description} onChangeText={setDescription} placeholder="Description" />
          <AppButton label="Save Course" onPress={onCreate} />
        </AppCard>

        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <FlatList
            data={courses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <AppCard>
                <AppText variant="subtitle">{item.title}</AppText>
                <AppText>{item.duration}</AppText>
                <AppText>{formatCurrency(item.fee)}</AppText>
                <AppText>{item.description}</AppText>
              </AppCard>
            )}
            ListEmptyComponent={<EmptyState title="No courses yet" subtitle="Create your first course" />}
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
  list: {
    paddingBottom: 24
  },
  formTitle: {
    marginBottom: 8
  }
});
