import React, { createContext, useContext, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { useAppTheme } from '../../core/theme/useAppTheme';

type ToastTone = 'success' | 'error';

type ToastContextValue = {
  showToast: (message: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppTheme();
  const [toast, setToast] = useState<{ visible: boolean; message: string; tone: ToastTone }>({
    visible: false,
    message: '',
    tone: 'success'
  });

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast: (message, tone = 'success') => {
        setToast({ visible: true, message, tone });
        setTimeout(() => {
          setToast((current) => ({ ...current, visible: false }));
        }, 1800);
      }
    }),
    []
  );

  const backgroundColor = toast.tone === 'success' ? theme.colors.accent : theme.colors.danger;

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast.visible ? (
        <View style={[styles.toast, { backgroundColor }]}>
          <AppText style={styles.toastText}>{toast.message}</AppText>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside ToastProvider');
  }
  return context;
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 30,
    left: 18,
    right: 18,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14
  },
  toastText: {
    color: '#ffffff',
    fontWeight: '700'
  }
});
