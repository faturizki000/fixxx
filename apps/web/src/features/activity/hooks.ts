import { useEffect } from 'react';
import { useActivityStore } from './store.js';

export function useActivity() {
  const { logs, loading, error, loadLogs } = useActivityStore();

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  return { logs, loading, error };
}
