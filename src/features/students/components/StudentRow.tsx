import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppText } from '../../../shared/components/AppText';
import { Student } from '../../../core/api/models';

export function StudentRow({
  student,
  onEdit,
  onDelete
}: {
  student: Student;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const rightActions = () => (
    <View style={styles.actions}>
      <View style={styles.action}>
        <AppButton label="Edit" tone="secondary" onPress={onEdit} />
      </View>
      <View style={styles.action}>
        <AppButton label="Delete" tone="danger" onPress={onDelete} />
      </View>
    </View>
  );

  return (
    <Swipeable renderRightActions={rightActions}>
      <AppCard>
        <AppText variant="subtitle">{student.fullName}</AppText>
        <AppText>Guardian: {student.guardianName}</AppText>
        <AppText>Phone: {student.phone}</AppText>
        <AppText>Progress: {student.progress}%</AppText>
      </AppCard>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12
  },
  action: {
    width: 88
  }
});
