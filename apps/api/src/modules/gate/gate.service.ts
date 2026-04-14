import { GateRepository } from './gate.repository.js';
import { ActivityRepository } from '../activity/activity.repository.js';
import { publishGateLog } from '../../realtime/realtime.js';
import { AuthRepository } from '../auth/auth.repository.js';

export class GateService {
  static async checkInOut(payload: { userId?: string; nrp?: string; type: 'IN' | 'OUT' }, verifierId: string) {
    let user = null;

    if (payload.userId) {
      user = await AuthRepository.findUserById(payload.userId);
    }

    if (!user && payload.nrp) {
      user = await AuthRepository.findUserByNrp(payload.nrp);
    }

    if (!user) {
      throw new Error('Target user not found');
    }

    const gateLog = await GateRepository.createGateLog({
      user_id: user.id,
      type: payload.type,
      verified_by: verifierId,
    });

    await ActivityRepository.logAction({
      user_id: verifierId,
      action: `gate_${payload.type.toLowerCase()}`,
      entity: 'gate_logs',
      metadata: { target_user_id: user.id, target_nrp: user.nrp },
    });

    publishGateLog(gateLog);
    return gateLog;
  }

  static async getGateLogs(userId?: string, limit = 50) {
    return GateRepository.getGateLogs(userId, limit);
  }
}
