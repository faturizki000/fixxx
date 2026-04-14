import type { UserProfile } from '@karyo-os/types';

export interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}
