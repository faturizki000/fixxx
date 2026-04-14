import { useEffect } from 'react';
import { useAuthStore } from './store.js';

export function useAuth() {
  const { user, loading, error, loadSession, signIn, signOut } = useAuthStore();

  useEffect(() => {
    if (!user && !loading) {
      void loadSession();
    }
  }, [user, loading, loadSession]);

  return { user, loading, error, signIn, signOut };
}
