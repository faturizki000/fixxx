import type { Attendance } from '@karyo-os/types';
import { AttendanceRepository } from './attendance.repository.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class AttendanceService {
  static async listAttendance(userId: string, limit: number): Promise<Attendance[]> {
    return AttendanceRepository.listAttendance(userId, limit);
  }

  static async checkIn(userId: string): Promise<Attendance> {
    return AttendanceRepository.serverCheckIn(userId);
  }

  static async checkOut(userId: string): Promise<Attendance> {
    return AttendanceRepository.serverCheckOut(userId);
  }
}
