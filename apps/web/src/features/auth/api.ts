import type { UserProfile } from '@karyo-os/types';
import type { ApiResponse } from '@karyo-os/types';
import { apiPost, apiGet } from '../../api/client';

export interface LoginRequest {
  nrp: string;
  password: string;
}

export interface AuthSessionResponse {
  user: UserProfile;
}

export async function login(request: LoginRequest): Promise<ApiResponse<AuthSessionResponse>> {
  return apiPost<AuthSessionResponse>('/api/auth/login', request);
}

export async function logout(): Promise<ApiResponse<{ message: string }>> {
  return apiPost('/api/auth/logout', {});
}

export async function fetchSession(): Promise<ApiResponse<AuthSessionResponse>> {
  return apiGet('/api/auth/session');
}
