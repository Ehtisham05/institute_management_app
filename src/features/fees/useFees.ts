import { useEffect, useMemo, useState } from 'react';
import { FeeRecord } from '../../core/api/models';
import { createFeeRecord, subscribeFees } from './fees.service';
import { calculateFeeBalance } from '../../shared/utils/formatters';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:fees';

export function useFees() {
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCache<FeeRecord[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setFees(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeFees(
      (items) => {
        setFees(items);
        saveCache(CACHE_KEY, items);
        setLoading(false);
      },
      () => setLoading(false)
    );

    return unsubscribe;
  }, []);

  const summary = useMemo(() => {
    const totalDue = fees.reduce((sum, entry) => sum + entry.amountDue, 0);
    const totalPaid = fees.reduce((sum, entry) => sum + entry.amountPaid, 0);
    const pending = fees.filter((entry) => entry.status !== 'paid').length;
    return {
      totalDue,
      totalPaid,
      totalBalance: calculateFeeBalance(totalDue, totalPaid),
      pending
    };
  }, [fees]);

  return useMemo(() => ({ fees, loading, summary, createFeeRecord }), [fees, loading, summary]);
}
