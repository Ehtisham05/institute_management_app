import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where } from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { FeeRecord } from '../../core/api/models';
import { db } from '../../core/firebase/config';

export type FeeInput = Omit<FeeRecord, 'id' | 'createdAt'>;

export function subscribeFees(onData: (items: FeeRecord[]) => void, onError: (error: Error) => void) {
  const feesQuery = query(collection(db, COLLECTIONS.fees), orderBy('createdAt', 'desc'));
  return onSnapshot(
    feesQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as FeeRecord);
      onData(data);
    },
    (error) => onError(error)
  );
}

export function subscribeDueFees(onData: (items: FeeRecord[]) => void, onError: (error: Error) => void) {
  const dueQuery = query(collection(db, COLLECTIONS.fees), where('status', '!=', 'paid'));
  return onSnapshot(
    dueQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as FeeRecord);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function createFeeRecord(payload: FeeInput) {
  await addDoc(collection(db, COLLECTIONS.fees), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}
