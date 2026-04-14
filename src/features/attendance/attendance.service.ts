import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where } from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { AttendanceRecord } from '../../core/api/models';
import { db } from '../../core/firebase/config';

export type AttendanceInput = Omit<AttendanceRecord, 'id' | 'createdAt'>;

export function subscribeAttendance(onData: (items: AttendanceRecord[]) => void, onError: (error: Error) => void) {
  const attendanceQuery = query(collection(db, COLLECTIONS.attendance), orderBy('createdAt', 'desc'));
  return onSnapshot(
    attendanceQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as AttendanceRecord);
      onData(data);
    },
    (error) => onError(error)
  );
}

export function subscribeLowAttendance(
  threshold: number,
  onData: (items: AttendanceRecord[]) => void,
  onError: (error: Error) => void
) {
  const lowQuery = query(collection(db, COLLECTIONS.attendance), where('percentage', '<', threshold));
  return onSnapshot(
    lowQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as AttendanceRecord);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function markAttendance(payload: AttendanceInput) {
  await addDoc(collection(db, COLLECTIONS.attendance), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}
