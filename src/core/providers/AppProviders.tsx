import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AuthProvider, useAuth } from '../../features/auth/context/AuthContext';
import { ToastProvider } from '../../shared/components/ToastProvider';
import { registerPushToken, savePushToken } from '../../features/notifications/notifications.service';

function NotificationBootstrap() {
  const { user } = useAuth();

  useEffect(() => {
    let cancelled = false;

    const syncToken = async () => {
      if (!user) {
        return;
      }
      const token = await registerPushToken();
      if (!cancelled && token) {
        await savePushToken(user.uid, token);
      }
    };

    syncToken().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [user]);

  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <ToastProvider>
            <NotificationBootstrap />
            {children}
          </ToastProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
