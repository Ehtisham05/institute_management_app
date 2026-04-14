import { useEffect, useMemo, useState } from 'react';
import { Course } from '../../core/api/models';
import { createCourse, subscribeCourses } from './courses.service';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:courses';

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCache<Course[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setCourses(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeCourses(
      (items) => {
        setCourses(items);
        saveCache(CACHE_KEY, items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  return useMemo(() => ({ courses, loading, createCourse }), [courses, loading]);
}
