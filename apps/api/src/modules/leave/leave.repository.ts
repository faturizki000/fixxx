import { supabase } from '../../config/supabase.js';
import type { LeaveRequest } from '@karyo-os/types';

export class LeaveRepository {
  static async listLeaveRequests(filters: { userId?: string; satuan?: string }): Promise<LeaveRequest[]> {
    let query = supabase
      .from('leave_requests')
      .select('*, user:user_id(id,nrp,name,role,battalion_id), reviewer:reviewed_by(id,nrp,name,role,battalion_id)')
      .order('created_at', { ascending: false });

    if (filters.userId) query = query.eq('user_id', filters.userId);
    const { data, error } = await query;
    if (error) {
      throw new Error(`Failed to list leave requests: ${error.message}`);
    }

    let requests = (data as LeaveRequest[]) ?? [];
    if (filters.satuan) {
      requests = requests.filter((request) => request.user?.satuan === filters.satuan);
    }
    return requests;
  }

  static async createLeaveRequest(payload: Omit<LeaveRequest, 'id' | 'created_at' | 'user' | 'reviewer'>): Promise<LeaveRequest> {
    const { data, error } = await supabase
      .from('leave_requests')
      .insert(payload)
      .select('*, user:user_id(id,nrp,name,role,battalion_id), reviewer:reviewed_by(id,nrp,name,role,battalion_id)')
      .single();

    if (error) {
      throw new Error(`Failed to create leave request: ${error.message}`);
    }
    return data as LeaveRequest;
  }

  static async reviewLeaveRequest(id: string, status: LeaveRequest['status'], reviewedBy: string): Promise<LeaveRequest> {
    const { data, error } = await supabase
      .from('leave_requests')
      .update({ status, reviewed_by: reviewedBy, reviewed_at: new Date().toISOString() })
      .eq('id', id)
      .select('*, user:user_id(id,nrp,name,role,battalion_id), reviewer:reviewed_by(id,nrp,name,role,battalion_id)')
      .single();

    if (error) {
      throw new Error(`Failed to review leave request: ${error.message}`);
    }
    return data as LeaveRequest;
  }
}
