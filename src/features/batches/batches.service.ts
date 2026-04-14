import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { Batch } from '../../core/api/models';
import { db } from '../../core/firebase/config';

export type BatchInput = Omit<Batch, 'id' | 'createdAt'>;

export function subscribeBatches(onData: (items: Batch[]) => void, onError: (error: Error) => void) {
  const batchesQuery = query(collection(db, COLLECTIONS.batches), orderBy('createdAt', 'desc'));
  return onSnapshot(
    batchesQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as Batch);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function createBatch(payload: BatchInput) {
  await addDoc(collection(db, COLLECTIONS.batches), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}
