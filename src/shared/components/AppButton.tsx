import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { useAppTheme } from '../../core/theme/useAppTheme';

type Tone = 'primary' | 'secondary' | 'danger' | 'accent';

export function AppButton({
  label,
  onPress,
  loading,
  tone = 'primary'
}: {
  label: string;
  onPress: () => void;
  loading?: boolean;
  tone?: Tone;
}) {
  const theme = useAppTheme();

  const toneStyle = {
    primary: { backgroundColor: theme.colors.primary, textColor: '#ffffff' },
    secondary: { backgroundColor: theme.colors.secondary, textColor: theme.colors.text },
    danger: { backgroundColor: theme.colors.danger, textColor: '#ffffff' },
    accent: { backgroundColor: theme.colors.accent, textColor: '#ffffff' }
  }[tone];

  return (
    <Pressable style={[styles.button, { backgroundColor: toneStyle.backgroundColor }]} onPress={onPress}>
      {loading ? (
        <ActivityIndicator color={toneStyle.textColor} />
      ) : (
        <Text style={[styles.label, { color: toneStyle.textColor }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  label: {
    fontWeight: '700',
    fontSize: 14
  }
});
