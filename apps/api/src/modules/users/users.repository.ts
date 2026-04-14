import { supabase } from '../../config/supabase.js';
import type { PublicUser } from '../auth/auth.types.js';

export class UsersRepository {
  static async listAllUsers(): Promise<PublicUser[]> {
    const { data, error } = await supabase
      .from('users')
      .select('id,nrp,name,role,battalion_id')
      .order('name');

    if (error) {
      throw new Error(`Failed to load users: ${error.message}`);
    }

    return data as PublicUser[];
  }

  static async listUsersByBattalion(battalionId: string): Promise<PublicUser[]> {
    const { data, error } = await supabase
      .from('users')
      .select('id,nrp,name,role,battalion_id')
      .eq('battalion_id', battalionId)
      .order('name');

    if (error) {
      throw new Error(`Failed to load battalion users: ${error.message}`);
    }

    return data as PublicUser[];
  }
}
