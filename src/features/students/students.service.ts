import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { Student } from '../../core/api/models';
import { db } from '../../core/firebase/config';

export type StudentInput = Omit<Student, 'id' | 'createdAt'>;

export function subscribeStudents(onData: (items: Student[]) => void, onError: (error: Error) => void) {
  const studentsQuery = query(collection(db, COLLECTIONS.students), orderBy('createdAt', 'desc'));

  return onSnapshot(
    studentsQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as Student);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function createStudent(payload: StudentInput) {
  await addDoc(collection(db, COLLECTIONS.students), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function updateStudent(id: string, payload: Partial<StudentInput>) {
  await updateDoc(doc(db, COLLECTIONS.students, id), {
    ...payload,
    updatedAt: serverTimestamp()
  });
}

export async function removeStudent(id: string) {
  await deleteDoc(doc(db, COLLECTIONS.students, id));
}
