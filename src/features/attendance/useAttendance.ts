import { useEffect, useMemo, useState } from 'react';
import { AttendanceRecord } from '../../core/api/models';
import { calculateAttendancePercentage } from '../../shared/utils/formatters';
import { markAttendance, subscribeAttendance } from './attendance.service';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:attendance';

export function useAttendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCache<AttendanceRecord[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setRecords(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeAttendance(
      (items) => {
        setRecords(items);
        saveCache(CACHE_KEY, items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  const insights = useMemo(() => {
    const grouped: Record<string, { present: number; total: number }> = {};
    for (const record of records) {
      if (!grouped[record.studentId]) {
        grouped[record.studentId] = { present: 0, total: 0 };
      }
      grouped[record.studentId].total += 1;
      if (record.status === 'present') {
        grouped[record.studentId].present += 1;
      }
    }

    const percentages = Object.values(grouped).map((item) =>
      calculateAttendancePercentage(item.present, item.total)
    );

    const average = percentages.length
      ? Math.round(percentages.reduce((sum, value) => sum + value, 0) / percentages.length)
      : 0;

    return { average };
  }, [records]);

  return useMemo(() => ({ records, loading, insights, markAttendance }), [insights, loading, records]);
}
