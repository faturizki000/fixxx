import type { LeaveRequest } from '@karyo-os/types';
import { LeaveRepository } from './leave.repository.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class LeaveService {
  static async listLeaveRequests(filters: { userId?: string; satuan?: string }): Promise<LeaveRequest[]> {
    return LeaveRepository.listLeaveRequests(filters);
  }

  static async createLeaveRequest(data: Omit<LeaveRequest, 'id' | 'created_at' | 'user' | 'reviewer'>): Promise<LeaveRequest> {
    return LeaveRepository.createLeaveRequest(data);
  }

  static async reviewLeaveRequest(id: string, status: LeaveRequest['status'], reviewedBy: string): Promise<LeaveRequest> {
    return LeaveRepository.reviewLeaveRequest(id, status, reviewedBy);
  }
}
