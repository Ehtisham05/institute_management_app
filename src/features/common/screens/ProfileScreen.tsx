import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAuth } from '../../auth/context/AuthContext';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';

export function ProfileScreen() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <AppScreen>
        <View style={styles.wrap}>
          <AppText>No user session</AppText>
        </View>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <View style={styles.wrap}>
        <AppCard>
          <AppText variant="title">{user.name}</AppText>
          <AppText style={styles.row}>Email: {user.email}</AppText>
          <AppText style={styles.row}>Role: {user.role}</AppText>
        </AppCard>
        <AppButton label="Logout" tone="danger" onPress={() => logout()} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: 16
  },
  row: {
    marginTop: 8
  }
});
