import { RolesRepository } from './roles.repository.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class RolesService {
  static async listRoles(_user: SessionPayload) {
    return RolesRepository.listRoles();
  }
}
