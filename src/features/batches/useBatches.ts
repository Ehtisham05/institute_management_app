import { useEffect, useMemo, useState } from 'react';
import { Batch } from '../../core/api/models';
import { createBatch, subscribeBatches } from './batches.service';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:batches';

export function useBatches() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCache<Batch[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setBatches(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeBatches(
      (items) => {
        setBatches(items);
        saveCache(CACHE_KEY, items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  return useMemo(() => ({ batches, loading, createBatch }), [batches, loading]);
}
