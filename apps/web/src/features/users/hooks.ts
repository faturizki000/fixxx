import { useEffect } from 'react';
import { useUsersStore } from './store.js';

export function useUsers() {
  const { users, loading, error, loadUsers } = useUsersStore();

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  return { users, loading, error };
}
