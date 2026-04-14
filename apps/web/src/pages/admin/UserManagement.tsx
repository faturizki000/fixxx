import { useUsers } from '../../features/users/hooks.ts';
import FeaturePage from '../FeaturePage.tsx';

export default function UserManagement() {
  const { users, loading, error } = useUsers();

  return (
    <FeaturePage title="User Management" subtitle="Manage registered personnel and view roles.">
      {loading ? (
        <p>Loading users…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="overflow-hidden rounded border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">NRP</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Role</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Battalion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 text-sm text-slate-700">{user.nrp}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{user.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{user.role}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{user.battalion_id ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </FeaturePage>
  );
}
