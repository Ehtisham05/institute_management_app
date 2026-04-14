import React from 'react';
import { StyleSheet } from 'react-native';
import { AppCard } from './AppCard';
import { AppText } from './AppText';

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <AppCard style={styles.card}>
      <AppText style={styles.label}>{label}</AppText>
      <AppText variant="title">{value}</AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginBottom: 0
  },
  label: {
    marginBottom: 4
  }
});
