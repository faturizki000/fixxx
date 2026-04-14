import { supabase } from '../../config/supabase.js';
import type { Attendance } from '@karyo-os/types';

export class AttendanceRepository {
  static async listAttendance(userId: string, limit: number): Promise<Attendance[]> {
    const { data, error } = await supabase
      .from('attendance')
      .select('*, user:user_id(id,nrp,name,role,battalion_id)')
      .eq('user_id', userId)
      .order('tanggal', { ascending: false })
      .limit(limit);

    if (error) {
      throw new Error(`Failed to list attendance: ${error.message}`);
    }
    return (data as Attendance[]) ?? [];
  }

  static async serverCheckIn(userId: string): Promise<Attendance> {
    const { data, error } = await supabase.rpc('server_checkin', { p_user_id: userId });
    if (error) {
      throw new Error(`Check-in failed: ${error.message}`);
    }
    return data as Attendance;
  }

  static async serverCheckOut(userId: string): Promise<Attendance> {
    const { data, error } = await supabase.rpc('server_checkout', { p_user_id: userId });
    if (error) {
      throw new Error(`Check-out failed: ${error.message}`);
    }
    return data as Attendance;
  }
}
