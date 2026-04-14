import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { useAppTheme } from '../../core/theme/useAppTheme';

export function AppInput(props: TextInputProps) {
  const theme = useAppTheme();
  return (
    <TextInput
      placeholderTextColor={theme.colors.subText}
      {...props}
      style={[
        styles.input,
        {
          color: theme.colors.text,
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border
        },
        props.style
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8
  }
});
