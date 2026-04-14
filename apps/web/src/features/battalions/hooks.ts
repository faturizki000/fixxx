import { useEffect } from 'react';
import { useBattalionsStore } from './store.ts';

export function useBattalions() {
  const { battalions, loading, error, loadBattalions } = useBattalionsStore();

  useEffect(() => {
    void loadBattalions();
  }, [loadBattalions]);

  return { battalions, loading, error };
}
