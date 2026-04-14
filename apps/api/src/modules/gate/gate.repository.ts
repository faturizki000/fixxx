import { supabase } from '../../config/supabase.js';

export interface GateLogRow {
  id: string;
  user_id: string;
  type: 'IN' | 'OUT';
  timestamp: string;
  verified_by: string;
  status: string;
}

export class GateRepository {
  static async createGateLog(data: {
    user_id: string;
    type: 'IN' | 'OUT';
    verified_by: string;
  }): Promise<GateLogRow> {
    const payload = {
      user_id: data.user_id,
      type: data.type,
      timestamp: new Date().toISOString(),
      verified_by: data.verified_by,
      status: 'VERIFIED',
    };

    const { data: inserted, error } = await supabase.from('gate_logs').insert(payload).select('*').single();
    if (error || !inserted) {
      throw new Error(`Unable to save gate log: ${error?.message ?? 'unknown error'}`);
    }

    return inserted as GateLogRow;
  }

  static async getGateLogs(userId?: string, limit = 50): Promise<GateLogRow[]> {
    let query = supabase.from('gate_logs').select('id,user_id,type,timestamp,verified_by,status').order('timestamp', { ascending: false }).limit(limit);
    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Unable to fetch gate logs: ${error.message}`);
    }
    return data as GateLogRow[];
  }
}
