import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { COLLECTIONS } from '../../core/api/collections';
import { Course } from '../../core/api/models';
import { db } from '../../core/firebase/config';

export type CourseInput = Omit<Course, 'id' | 'createdAt'>;

export function subscribeCourses(onData: (items: Course[]) => void, onError: (error: Error) => void) {
  const coursesQuery = query(collection(db, COLLECTIONS.courses), orderBy('createdAt', 'desc'));
  return onSnapshot(
    coursesQuery,
    (snapshot) => {
      const data = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as Course);
      onData(data);
    },
    (error) => onError(error)
  );
}

export async function createCourse(payload: CourseInput) {
  await addDoc(collection(db, COLLECTIONS.courses), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}
