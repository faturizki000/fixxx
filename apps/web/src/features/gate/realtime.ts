export interface GateLogEvent {
  id: string;
  user_id: string;
  type: 'IN' | 'OUT';
  timestamp: string;
  verified_by: string;
  status: string;
}

let source: EventSource | null = null;

export function subscribeGateLogStream(onEvent: (event: GateLogEvent) => void, onError: (error: unknown) => void) {
  if (source) {
    source.close();
  }

  source = new EventSource('/api/gate/stream');
  source.addEventListener('gate-log', (event) => {
    try {
      const payload = JSON.parse((event as MessageEvent).data) as GateLogEvent;
      onEvent(payload);
    } catch (error) {
      onError(error);
    }
  });

  source.onerror = (error) => {
    onError(error);
  };

  return () => {
    source?.close();
    source = null;
  };
}
