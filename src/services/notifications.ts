import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

function isExpoGo() {
  return Constants.executionEnvironment === 'storeClient';
}

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  if (!Device.isDevice || isExpoGo()) {
    return null;
  }

  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      return null;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX
      });
    }

    const tokenResponse = await Notifications.getExpoPushTokenAsync();
    return tokenResponse.data;
  } catch {
    return null;
  }
}

export async function savePushToken(userId: string, token: string) {
  const userRef = doc(db, 'users', userId);
  await setDoc(
    userRef,
    {
      pushToken: token,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function scheduleLocalAnnouncement(title: string, body: string) {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body
      },
      trigger: null
    });
  } catch {
    return;
  }
}
