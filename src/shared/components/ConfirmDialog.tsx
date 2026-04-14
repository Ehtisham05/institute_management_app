import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { AppButton } from './AppButton';
import { AppCard } from './AppCard';
import { AppText } from './AppText';

export function ConfirmDialog({
  visible,
  title,
  message,
  onCancel,
  onConfirm
}: {
  visible: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <AppCard style={styles.card}>
          <AppText variant="subtitle">{title}</AppText>
          <AppText style={styles.message}>{message}</AppText>
          <View style={styles.actions}>
            <Pressable style={styles.flex} onPress={onCancel}>
              <AppButton label="Cancel" onPress={onCancel} tone="secondary" />
            </Pressable>
            <Pressable style={styles.flex} onPress={onConfirm}>
              <AppButton label="Confirm" onPress={onConfirm} tone="danger" />
            </Pressable>
          </View>
        </AppCard>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 20
  },
  card: {
    marginBottom: 0
  },
  message: {
    marginTop: 8,
    marginBottom: 12
  },
  actions: {
    flexDirection: 'row',
    gap: 8
  },
  flex: {
    flex: 1
  }
});
