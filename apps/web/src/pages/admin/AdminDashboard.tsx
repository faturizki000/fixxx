import FeaturePage from '../FeaturePage.tsx';
import { useUsers } from '../../features/users/hooks.ts';
import { useActivity } from '../../features/activity/hooks.ts';

export default function AdminDashboard() {
  const { users, loading: usersLoading } = useUsers();
  const { logs, loading: logsLoading } = useActivity();

  return (
    <FeaturePage title="Admin Dashboard" subtitle="Overview of personnel and audit activity.">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-slate-200 p-5">
          <h2 className="text-xl font-semibold text-slate-900">User summary</h2>
          <p className="mt-3 text-slate-600">Total active users managed by the system.</p>
          <div className="mt-4 text-4xl font-bold text-slate-900">{usersLoading ? 'Loading...' : users.length}</div>
        </section>
        <section className="rounded border border-slate-200 p-5">
          <h2 className="text-xl font-semibold text-slate-900">Recent audit events</h2>
          <p className="mt-3 text-slate-600">Latest activity logged by the backend.</p>
          <div className="mt-4 text-lg font-medium text-slate-700">{logsLoading ? 'Loading...' : `${logs.length} events`}</div>
        </section>
      </div>
    </FeaturePage>
  );
}
