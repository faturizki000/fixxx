import FeaturePage from '../FeaturePage.tsx';
import { useRoles } from '../../features/roles/hooks.ts';

export default function Roles() {
  const { roles, loading, error } = useRoles();

  return (
    <FeaturePage title="Roles" subtitle="View available system roles and permissions.">
      {loading ? (
        <p>Loading roles…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50 text-left text-sm uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {roles.map((role) => (
                <tr key={role.id}>
                  <td className="px-4 py-3 text-sm text-slate-700">{role.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{role.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </FeaturePage>
  );
}
