export type Role = 'admin' | 'guard' | 'komandan' | 'prajurit' | 'user';

export interface UserRecord {
  id: string;
  nrp: string;
  name: string;
  role: Role;
  battalion_id: string | null;
  password_hash: string;
}

export interface PublicUser {
  id: string;
  nrp: string;
  name: string;
  role: Role;
  battalion_id: string | null;
}

export interface SessionPayload {
  userId: string;
  nrp: string;
  name: string;
  role: Role;
  battalionId: string | null;
}
