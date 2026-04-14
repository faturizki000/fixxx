import { BattalionRepository } from './battalion.repository.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class BattalionService {
  static async listBattalions(_user: SessionPayload) {
    return BattalionRepository.listBattalions();
  }
}
