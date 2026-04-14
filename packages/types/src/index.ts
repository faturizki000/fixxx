export type Role = 'admin' | 'guard' | 'komandan' | 'prajurit' | 'user';

export interface UserProfile {
  id: string;
  nrp: string;
  name: string;
  role: Role;
  battalion_id: string | null;
  satuan?: string;
}

export interface GateLog {
  id: string;
  user_id: string;
  type: 'IN' | 'OUT';
  timestamp: string;
  verified_by: string;
  status: string;
}

export interface Battalion {
  id: string;
  code: string;
  name: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
}

export interface Task {
  id: string;
  judul: string;
  deskripsi?: string;
  assigned_to?: string;
  assigned_by?: string;
  status: 'pending' | 'in_progress' | 'done' | 'approved' | 'rejected';
  prioritas: 1 | 2 | 3;
  deadline?: string;
  satuan?: string;
  created_at: string;
  updated_at: string;
  assignee?: UserProfile;
  assigner?: UserProfile;
}

export interface TaskReport {
  id: string;
  task_id: string;
  user_id: string;
  isi_laporan: string;
  file_url?: string;
  submitted_at: string;
  task?: Task;
  user?: UserProfile;
}

export type AttendanceStatus = 'hadir' | 'izin' | 'sakit' | 'alpa' | 'dinas_luar';

export interface Attendance {
  id: string;
  user_id: string;
  tanggal: string;
  check_in?: string;
  check_out?: string;
  status: AttendanceStatus;
  keterangan?: string;
  created_at: string;
  user?: UserProfile;
}

export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: string;
  user_id: string;
  jenis_izin: 'cuti' | 'sakit' | 'dinas_luar';
  tanggal_mulai: string;
  tanggal_selesai: string;
  alasan: string;
  status: LeaveStatus;
  reviewed_by?: string;
  reviewed_at?: string;
  created_at: string;
  user?: UserProfile;
  reviewer?: UserProfile;
}

export interface Message {
  id: string;
  from_user?: string;
  to_user?: string;
  isi: string;
  is_read: boolean;
  created_at: string;
  sender?: UserProfile;
  receiver?: UserProfile;
}

export type LogisticsRequestStatus = 'pending' | 'approved' | 'rejected';

export interface LogisticsRequest {
  id: string;
  requested_by: string;
  satuan: string;
  nama_item: string;
  jumlah: number;
  satuan_item?: string;
  alasan: string;
  status: LogisticsRequestStatus;
  admin_note?: string;
  reviewed_by?: string;
  reviewed_at?: string;
  created_at: string;
  updated_at: string;
  requester?: UserProfile;
  reviewer?: UserProfile;
}

export interface GatePass {
  id: string;
  user_id: string;
  keperluan: string;
  tujuan: string;
  waktu_keluar: string;
  waktu_kembali: string;
  actual_keluar?: string;
  actual_kembali?: string;
  status: 'pending' | 'approved' | 'rejected' | 'out' | 'returned' | 'overdue';
  approved_by?: string;
  qr_token: string;
  created_at: string;
}

export interface Announcement {
  id: string;
  judul: string;
  isi: string;
  target_role?: Role[];
  target_satuan?: string;
  created_by?: string;
  is_pinned: boolean;
  created_at: string;
  creator?: {
    id: string;
    nrp: string;
    nama: string;
    role: Role;
  };
}

export interface ApiResponse<T> {
  data?: T;
  error?: boolean;
  message?: string;
}

export interface AuditEntry {
  id?: string;
  user_id: string;
  action: string;
  entity: string;
  metadata: Record<string, unknown>;
  created_at?: string;
}
