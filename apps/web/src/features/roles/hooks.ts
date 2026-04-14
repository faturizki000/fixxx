import { useEffect } from 'react';
import { useRolesStore } from './store.ts';

export function useRoles() {
  const { roles, loading, error, loadRoles } = useRolesStore();

  useEffect(() => {
    void loadRoles();
  }, [loadRoles]);

  return { roles, loading, error };
}
