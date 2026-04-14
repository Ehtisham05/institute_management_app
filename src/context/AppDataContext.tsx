import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { Batch, Course, NewsEvent } from '../types';
import { useAuth } from './AuthContext';

type AppDataContextValue = {
  courses: Course[];
  batches: Batch[];
  newsEvents: NewsEvent[];
  loading: boolean;
  addCourse: (course: Omit<Course, 'id'>) => Promise<void>;
  addBatch: (batch: Omit<Batch, 'id'>) => Promise<void>;
  addNewsEvent: (item: Omit<NewsEvent, 'id'>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  deleteBatch: (id: string) => Promise<void>;
  deleteNewsEvent: (id: string) => Promise<void>;
};

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

function mapDocs<T>(snapshot: { docs: Array<{ id: string; data: () => Record<string, unknown> }> }): T[] {
  return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as T);
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      setLoading(true);
      return;
    }

    if (!user) {
      setCourses([]);
      setBatches([]);
      setNewsEvents([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const coursesQuery = query(collection(db, 'courses'), orderBy('createdAt', 'desc'));
    const batchesQuery = query(collection(db, 'batches'), orderBy('createdAt', 'desc'));
    const newsQuery = query(collection(db, 'newsEvents'), orderBy('createdAt', 'desc'));

    let settled = 0;
    const markSettled = () => {
      settled += 1;
      if (settled >= 3) {
        setLoading(false);
      }
    };

    const onError = () => {
      markSettled();
    };

    const unsubCourses = onSnapshot(
      coursesQuery,
      (snapshot) => {
        setCourses(mapDocs<Course>(snapshot));
        markSettled();
      },
      onError
    );

    const unsubBatches = onSnapshot(
      batchesQuery,
      (snapshot) => {
        setBatches(mapDocs<Batch>(snapshot));
        markSettled();
      },
      onError
    );

    const unsubNews = onSnapshot(
      newsQuery,
      (snapshot) => {
        setNewsEvents(mapDocs<NewsEvent>(snapshot));
        markSettled();
      },
      onError
    );

    return () => {
      unsubCourses();
      unsubBatches();
      unsubNews();
    };
  }, [authLoading, user]);

  const value = useMemo<AppDataContextValue>(() => {
    return {
      courses,
      batches,
      newsEvents,
      loading,
      addCourse: async (course) => {
        await addDoc(collection(db, 'courses'), {
          ...course,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      },
      addBatch: async (batch) => {
        await addDoc(collection(db, 'batches'), {
          ...batch,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      },
      addNewsEvent: async (item) => {
        await addDoc(collection(db, 'newsEvents'), {
          ...item,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      },
      deleteCourse: async (id) => {
        await deleteDoc(doc(db, 'courses', id));
      },
      deleteBatch: async (id) => {
        await deleteDoc(doc(db, 'batches', id));
      },
      deleteNewsEvent: async (id) => {
        await deleteDoc(doc(db, 'newsEvents', id));
      }
    };
  }, [batches, courses, loading, newsEvents]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return context;
}
