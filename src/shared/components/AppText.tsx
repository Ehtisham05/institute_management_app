import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle } from 'react-native';
import { useAppTheme } from '../../core/theme/useAppTheme';

type Variant = 'title' | 'subtitle' | 'body' | 'caption';

export function AppText({
  children,
  variant = 'body',
  style
}: {
  children: React.ReactNode;
  variant?: Variant;
  style?: StyleProp<TextStyle>;
}) {
  const theme = useAppTheme();
  const variantStyle = styles[variant];

  return <Text style={[variantStyle, { color: theme.colors.text }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: '800'
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600'
  },
  body: {
    fontSize: 14,
    fontWeight: '400'
  },
  caption: {
    fontSize: 12,
    fontWeight: '400'
  }
});
