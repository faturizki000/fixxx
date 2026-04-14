import { supabase } from '../../config/supabase.js';

export interface RoleRow {
  id: string;
  name: string;
  description: string;
}

export class RolesRepository {
  static async listRoles(): Promise<RoleRow[]> {
    const { data, error } = await supabase.from('roles').select('id,name,description').order('name');
    if (error) {
      throw new Error(`Unable to load roles: ${error.message}`);
    }
    return data as RoleRow[];
  }
}
