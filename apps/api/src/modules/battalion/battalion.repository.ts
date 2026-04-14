import { supabase } from '../../config/supabase.js';

export interface BattalionRow {
  id: string;
  code: string;
  name: string;
}

export class BattalionRepository {
  static async listBattalions(search?: string): Promise<BattalionRow[]> {
    let query = supabase.from('battalions').select('id,code,name').order('name');

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Failed to query battalions: ${error.message}`);
    }

    return data as BattalionRow[];
  }
}
