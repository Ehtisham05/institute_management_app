import { useEffect, useMemo, useState } from 'react';
import { NotificationItem } from '../../core/api/models';
import { createAnnouncement, subscribeNotifications } from './notifications.service';
import { loadCache, saveCache } from '../../shared/utils/cache';

const CACHE_KEY = 'cache:notifications';

export function useNotifications() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCache<NotificationItem[]>(CACHE_KEY, []).then((cached) => {
      if (cached.length) {
        setItems(cached);
        setLoading(false);
      }
    });

    const unsubscribe = subscribeNotifications(
      (data) => {
        setItems(data);
        saveCache(CACHE_KEY, data);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  return useMemo(() => ({ items, loading, createAnnouncement }), [items, loading]);
}
