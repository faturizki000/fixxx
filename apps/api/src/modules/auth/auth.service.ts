import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { AuthRepository } from './auth.repository.js';
import type { PublicUser, SessionPayload, UserRecord } from './auth.types.js';
import { ActivityRepository } from '../activity/activity.repository.js';

export class AuthService {
  static async login(nrp: string, password: string): Promise<PublicUser> {
    const user = await AuthRepository.findUserByNrp(nrp);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const valid = await AuthRepository.verifyPassword(user.password_hash, password);
    if (!valid) {
      await ActivityRepository.logAction({
        user_id: user.id,
        action: 'failed_login',
        entity: 'auth',
        metadata: { nrp },
      });
      throw new Error('Invalid credentials');
    }

    await ActivityRepository.logAction({
      user_id: user.id,
      action: 'login',
      entity: 'auth',
      metadata: { role: user.role },
    });

    return AuthRepository.toPublic(user);
  }

  static createSessionToken(user: PublicUser): string {
    const payload: SessionPayload = {
      userId: user.id,
      nrp: user.nrp,
      name: user.name,
      role: user.role,
      battalionId: user.battalion_id,
    };

    return jwt.sign(payload, env.SESSION_SECRET, { expiresIn: '2h' });
  }

  static verifySession(token: string): SessionPayload {
    return jwt.verify(token, env.SESSION_SECRET) as unknown as SessionPayload;
  }

  static async logout(userId: string): Promise<void> {
    await ActivityRepository.logAction({
      user_id: userId,
      action: 'logout',
      entity: 'auth',
      metadata: {},
    });
  }
}
