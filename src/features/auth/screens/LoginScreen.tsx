import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../../../shared/components/ToastProvider';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppInput } from '../../../shared/components/AppInput';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { useAppTheme } from '../../../core/theme/useAppTheme';

export function LoginScreen() {
  const theme = useAppTheme();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!email || !password) {
      showToast('Please enter email and password', 'error');
      return;
    }

    setLoading(true);
    const result = await login({ email, password });
    setLoading(false);

    if (!result.ok) {
      showToast(result.message ?? 'Login failed', 'error');
      return;
    }
    showToast('Welcome back');
  };

  return (
    <AppScreen>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.center}>
          <Ionicons name="school-outline" size={56} color={theme.colors.primary} />
          <AppText variant="title" style={styles.title}>
            The YES IT Institute
          </AppText>
          <AppText style={[styles.subtitle, { color: theme.colors.subText }]}>
            Institute Management System
          </AppText>
        </View>

        <AppCard>
          <AppInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <AppInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
          <AppButton label="Sign In" loading={loading} onPress={onSubmit} />
        </AppCard>
      </KeyboardAvoidingView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    justifyContent: 'center',
    padding: 16
  },
  center: {
    alignItems: 'center',
    marginBottom: 18
  },
  title: {
    marginTop: 8
  },
  subtitle: {
    marginTop: 2
  }
});
