import FeaturePage from '../FeaturePage.tsx';
import { useActivity } from '../../features/activity/hooks.ts';

export default function AuditLog() {
  const { logs, loading, error } = useActivity();

  return (
    <FeaturePage title="Audit Log" subtitle="Review immutable audit records from the backend.">
      {loading ? (
        <p>Loading audit data…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="space-y-3">
          {logs.map((log) => (
            <div key={`${log.user_id}-${log.action}-${log.created_at}`} className="rounded border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm text-slate-600">{new Date(log.created_at ?? '').toLocaleString()}</div>
              <div className="mt-2 text-slate-900 font-semibold">{log.action}</div>
              <div className="text-slate-700">Entity: {log.entity}</div>
              <pre className="mt-2 overflow-x-auto rounded bg-white p-3 text-xs text-slate-700">{JSON.stringify(log.metadata, null, 2)}</pre>
            </div>
          ))}
        </div>
      )}
    </FeaturePage>
  );
}
