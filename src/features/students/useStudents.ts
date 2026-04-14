import { useEffect, useMemo, useState } from 'react';
import { Student } from '../../core/api/models';
import { createStudent, removeStudent, StudentInput, subscribeStudents, updateStudent } from './students.service';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:students';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCache<Student[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setStudents(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeStudents(
      (items) => {
        setStudents(items);
        saveCache(CACHE_KEY, items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  return useMemo(
    () => ({
      students,
      loading,
      error,
      createStudent,
      updateStudent,
      removeStudent,
      refresh: () => setLoading(true)
    }),
    [error, loading, students]
  );
}

export type { StudentInput };
