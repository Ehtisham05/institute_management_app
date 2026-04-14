import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, ViewStyle } from 'react-native';
import { useAppTheme } from '../../core/theme/useAppTheme';

export function AppScreen({
  children,
  style
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const theme = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }, style]}>
      <StatusBar barStyle={theme.colors.background === '#0F172A' ? 'light-content' : 'dark-content'} />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
