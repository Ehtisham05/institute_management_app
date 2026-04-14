import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../core/theme/useAppTheme';

export function SkeletonRow() {
  const theme = useAppTheme();
  return (
    <View style={[styles.box, { backgroundColor: theme.colors.secondary, borderColor: theme.colors.border }]} />
  );
}

const styles = StyleSheet.create({
  box: {
    height: 78,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10
  }
});
