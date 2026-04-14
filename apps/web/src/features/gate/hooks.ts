import { useEffect } from 'react';
import { useGateStore } from './store.js';
import { subscribeGateLogStream } from './realtime.ts';

export function useGate() {
  const { logs, isLoading, error, loadLogs, checkIn, checkOut, appendLog } = useGateStore();

  useEffect(() => {
    void loadLogs();

    const unsubscribe = subscribeGateLogStream(
      (event) => {
        appendLog(event);
      },
      (err) => {
        // eslint-disable-next-line no-console
        console.error('Gate log stream error', err);
      },
    );

    return unsubscribe;
  }, [loadLogs, appendLog]);

  return {
    logs,
    isLoading,
    error,
    checkIn,
    checkOut,
  };
}
