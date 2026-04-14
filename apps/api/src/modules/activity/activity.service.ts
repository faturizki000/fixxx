import { ActivityRepository, type AuditEntry } from './activity.repository.js';

export class ActivityService {
  static async listLogs(limit = 100): Promise<AuditEntry[]> {
    return ActivityRepository.getActivityLogs(limit);
  }
}
