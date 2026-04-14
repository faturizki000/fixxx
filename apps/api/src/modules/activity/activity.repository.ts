import { supabase } from '../../config/supabase.js';

export interface AuditEntry {
  id?: string;
  user_id: string;
  action: string;
  entity: string;
  metadata: Record<string, unknown>;
  created_at?: string;
}

export class ActivityRepository {
  static async logAction(entry: AuditEntry): Promise<void> {
    const { error } = await supabase.from('activity_logs').insert({
      user_id: entry.user_id,
      action: entry.action,
      entity: entry.entity,
      metadata: entry.metadata,
    });

    if (error) {
      throw new Error(`Unable to write audit log: ${error.message}`);
    }
  }

  static async getActivityLogs(limit = 100): Promise<AuditEntry[]> {
    const { data, error } = await supabase
      .from('activity_logs')
      .select('id,user_id,action,entity,metadata,created_at')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw new Error(`Unable to load activity logs: ${error.message}`);
    }

    return data as AuditEntry[];
  }
}
