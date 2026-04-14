import { EventEmitter } from 'events';

export interface GateLogEvent {
  id: string;
  user_id: string;
  type: 'IN' | 'OUT';
  timestamp: string;
  verified_by: string;
  status: string;
}

const emitter = new EventEmitter();

export function publishGateLog(log: GateLogEvent): void {
  emitter.emit('gate-log', log);
}

export function subscribeGateLogs(callback: (event: GateLogEvent) => void): () => void {
  emitter.on('gate-log', callback);
  return () => {
    emitter.off('gate-log', callback);
  };
}
