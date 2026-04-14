import React from 'react';
import { FlatList, Linking, StyleSheet, View } from 'react-native';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { EmptyState } from '../../../shared/components/EmptyState';
import { useCourses } from '../../courses/useCourses';

export function MaterialsScreen() {
  const { courses } = useCourses();
  const materials = courses.flatMap((course) =>
    (course.materialLinks ?? []).map((link, index) => ({
      id: `${course.id}-${index}`,
      courseTitle: course.title,
      link
    }))
  );

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Course Materials</AppText>
        <AppText style={styles.subtitle}>PDFs and video links shared by faculty</AppText>
        <FlatList
          data={materials}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AppCard>
              <AppText variant="subtitle">{item.courseTitle}</AppText>
              <AppText style={styles.link}>{item.link}</AppText>
              <AppButton label="Open" onPress={() => Linking.openURL(item.link)} />
            </AppCard>
          )}
          ListEmptyComponent={<EmptyState title="No content available" subtitle="Admins can add links in courses" />}
          contentContainerStyle={styles.list}
        />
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
    marginBottom: 12
  },
  link: {
    marginVertical: 8
  },
  list: {
    paddingBottom: 24
  }
});
