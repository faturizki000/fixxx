import bcrypt from 'bcrypt';
import { supabase } from '../../config/supabase.js';
import type { UserRecord, PublicUser } from './auth.types.js';

const userFields = 'id,nrp,name,role,battalion_id,password_hash';

export class AuthRepository {
  static async findUserByNrp(nrp: string): Promise<UserRecord | null> {
    const { data, error } = await supabase
      .from('users')
      .select(userFields)
      .eq('nrp', nrp)
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Supabase error when finding user by NRP: ${error.message}`);
    }

    return data as UserRecord | null;
  }

  static async findUserById(id: string): Promise<UserRecord | null> {
    const { data, error } = await supabase
      .from('users')
      .select(userFields)
      .eq('id', id)
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Supabase error when finding user by ID: ${error.message}`);
    }

    return data as UserRecord | null;
  }

  static async verifyPassword(hash: string, password: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  static async toPublic(user: UserRecord): Promise<PublicUser> {
    return {
      id: user.id,
      nrp: user.nrp,
      name: user.name,
      role: user.role,
      battalion_id: user.battalion_id,
    };
  }
}
