import FeaturePage from '../FeaturePage.tsx';
import { useBattalions } from '../../features/battalions/hooks.ts';

export default function Battalions() {
  const { battalions, loading, error } = useBattalions();

  return (
    <FeaturePage title="Battalions" subtitle="Browse battalion assignments and unit codes.">
      {loading ? (
        <p>Loading battalions…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50 text-left text-sm uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Name</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {battalions.map((bat) => (
                <tr key={bat.id}>
                  <td className="px-4 py-3 text-sm text-slate-700">{bat.code}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{bat.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </FeaturePage>
  );
}
