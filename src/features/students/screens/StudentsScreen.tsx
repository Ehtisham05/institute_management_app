import React, { useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useDebouncedValue } from '../../../shared/hooks/useDebouncedValue';
import { StudentRow } from '../components/StudentRow';
import { useStudents } from '../useStudents';
import { EmptyState } from '../../../shared/components/EmptyState';
import { FloatingActionButton } from '../../../shared/components/FloatingActionButton';
import { AppInput } from '../../../shared/components/AppInput';
import { AppCard } from '../../../shared/components/AppCard';
import { AppButton } from '../../../shared/components/AppButton';
import { useToast } from '../../../shared/components/ToastProvider';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { SkeletonRow } from '../../../shared/components/SkeletonRow';
import { useAppTheme } from '../../../core/theme/useAppTheme';

export function StudentsScreen() {
  const theme = useAppTheme();
  const { students, loading, createStudent, removeStudent } = useStudents();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [batchFilter, setBatchFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [courseId, setCourseId] = useState('');
  const [batchId, setBatchId] = useState('');
  const debouncedSearch = useDebouncedValue(query);

  const filtered = useMemo(
    () =>
      students.filter((student) => {
        const bySearch = `${student.fullName} ${student.phone}`.toLowerCase().includes(debouncedSearch.toLowerCase());
        const byBatch = batchFilter ? student.batchId === batchFilter : true;
        return bySearch && byBatch;
      }),
    [batchFilter, debouncedSearch, students]
  );

  const onCreate = async () => {
    if (!fullName || !phone || !guardianName || !guardianPhone || !courseId || !batchId) {
      showToast('Fill all required fields', 'error');
      return;
    }

    await createStudent({
      fullName,
      phone,
      guardianName,
      guardianPhone,
      courseId,
      batchId,
      progress: 0,
      active: true
    });
    showToast('Student added');
    setShowForm(false);
    setFullName('');
    setPhone('');
    setGuardianName('');
    setGuardianPhone('');
    setCourseId('');
    setBatchId('');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Students</AppText>
        <AppText style={{ color: theme.colors.subText }}>Manage profiles, batches, attendance and progress</AppText>
        <View style={styles.space} />
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search student by name or phone" />
        <AppInput value={batchFilter} onChangeText={setBatchFilter} placeholder="Filter by batch ID" />

        {showForm ? (
          <AppCard>
            <AppText variant="subtitle" style={styles.formTitle}>
              Add Student
            </AppText>
            <AppInput value={fullName} onChangeText={setFullName} placeholder="Student full name" />
            <AppInput value={phone} onChangeText={setPhone} placeholder="Student phone" keyboardType="phone-pad" />
            <AppInput value={guardianName} onChangeText={setGuardianName} placeholder="Guardian name" />
            <AppInput value={guardianPhone} onChangeText={setGuardianPhone} placeholder="Guardian phone" />
            <AppInput value={courseId} onChangeText={setCourseId} placeholder="Course ID" />
            <AppInput value={batchId} onChangeText={setBatchId} placeholder="Batch ID" />
            <View style={styles.formActions}>
              <View style={styles.formBtn}>
                <AppButton label="Cancel" tone="secondary" onPress={() => setShowForm(false)} />
              </View>
              <View style={styles.formBtn}>
                <AppButton label="Save" onPress={onCreate} />
              </View>
            </View>
          </AppCard>
        ) : null}

        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <StudentRow student={item} onEdit={() => showToast('Edit flow scaffolded')} onDelete={() => setDeleteId(item.id)} />
            )}
            refreshControl={<RefreshControl refreshing={false} onRefresh={() => showToast('Data auto-sync is enabled')} />}
            ListEmptyComponent={<EmptyState title="No students found" subtitle="Try changing filters or add a new student" />}
            contentContainerStyle={styles.list}
          />
        )}
      </View>
      <FloatingActionButton onPress={() => setShowForm(true)} />
      <ConfirmDialog
        visible={Boolean(deleteId)}
        title="Delete Student"
        message="This action cannot be undone."
        onCancel={() => setDeleteId(null)}
        onConfirm={async () => {
          if (deleteId) {
            await removeStudent(deleteId);
            showToast('Student deleted');
          }
          setDeleteId(null);
        }}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  space: {
    height: 10
  },
  list: {
    paddingBottom: 90
  },
  formTitle: {
    marginBottom: 8
  },
  formActions: {
    flexDirection: 'row',
    gap: 8
  },
  formBtn: {
    flex: 1
  }
});
