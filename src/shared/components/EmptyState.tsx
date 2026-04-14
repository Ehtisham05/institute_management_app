import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { useAppTheme } from '../../core/theme/useAppTheme';

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  const theme = useAppTheme();
  return (
    <View style={styles.container}>
      <Ionicons name="layers-outline" size={42} color={theme.colors.subText} />
      <AppText variant="subtitle" style={styles.title}>
        {title}
      </AppText>
      <AppText style={{ color: theme.colors.subText }}>{subtitle}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36
  },
  title: {
    marginTop: 8,
    marginBottom: 4
  }
});
