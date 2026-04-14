import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { addDoc, collection, doc, onSnapshot, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { NotificationItem } from '../../core/api/models';
import { db } from '../../core/firebase/config';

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

export async function registerPushToken() {
  if (!Device.isDevice || isExpoGo()) {
    return null;
  }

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

  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}

export function subscribeNotifications(onData: (items: NotificationItem[]) => void, onError: (error: Error) => void) {
  const notificationsQuery = query(collection(db, COLLECTIONS.notifications), orderBy('createdAt', 'desc'));
  return onSnapshot(
    notificationsQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as NotificationItem);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function createAnnouncement(payload: Omit<NotificationItem, 'id' | 'createdAt'>) {
  await addDoc(collection(db, COLLECTIONS.notifications), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: payload.title,
      body: payload.body
    },
    trigger: null
  });
}

export async function savePushToken(userId: string, token: string) {
  await setDoc(
    doc(db, COLLECTIONS.users, userId),
    {
      pushToken: token,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}
