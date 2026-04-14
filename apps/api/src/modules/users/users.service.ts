import { UsersRepository } from './users.repository.js';
import type { PublicUser } from '../auth/auth.types.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class UsersService {
  static async listUsers(currentUser: SessionPayload): Promise<PublicUser[]> {
    if (currentUser.role === 'admin') {
      return UsersRepository.listAllUsers();
    }

    if (currentUser.role === 'guard' && currentUser.battalionId) {
      return UsersRepository.listUsersByBattalion(currentUser.battalionId);
    }

    return [];
  }
}
