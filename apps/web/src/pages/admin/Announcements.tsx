import { useState } from 'react';
import { Button, Card } from '@karyo-os/ui';
import FeaturePage from '../FeaturePage.tsx';
import { useAnnouncements } from '../../features/announcements/hooks.ts';

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Komandan', value: 'komandan' },
  { label: 'Prajurit', value: 'prajurit' },
];

export default function Announcements() {
  const { announcements, loading, error, createAnnouncement, deleteAnnouncement, togglePin } = useAnnouncements();
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    judul: '',
    isi: '',
    target_satuan: '',
    is_pinned: false,
    target_admin: false,
    target_komandan: false,
    target_prajurit: false,
  });

  const selectedRoles: Array<'admin' | 'komandan' | 'prajurit'> = [];
  if (form.target_admin) selectedRoles.push('admin');
  if (form.target_komandan) selectedRoles.push('komandan');
  if (form.target_prajurit) selectedRoles.push('prajurit');

  const handleSubmit = async () => {
    if (!form.judul.trim() || !form.isi.trim()) {
      return;
    }

    await createAnnouncement({
      judul: form.judul,
      isi: form.isi,
      target_role: selectedRoles.length > 0 ? selectedRoles : undefined,
      target_satuan: form.target_satuan.trim() || undefined,
      is_pinned: form.is_pinned,
    });

    setForm({
      judul: '',
      isi: '',
      target_satuan: '',
      is_pinned: false,
      target_admin: false,
      target_komandan: false,
      target_prajurit: false,
    });
    setShowCreate(false);
  };

  return (
    <FeaturePage title="Announcements" subtitle="Create and manage notifications for personnel.">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-slate-700">Publish targeted announcements and pin important updates.</p>
          <Button text="Create Announcement" className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowCreate(true)} />
        </div>

        {showCreate && (
          <Card className="space-y-4">
            <div>
              <label className="block text-sm text-slate-700">Title</label>
              <input
                type="text"
                value={form.judul}
                onChange={(e) => setForm({ ...form, judul: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-700">Message</label>
              <textarea
                value={form.isi}
                onChange={(e) => setForm({ ...form, isi: e.target.value })}
                className="mt-1 w-full min-h-[120px] rounded border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm text-slate-700">Target Battalion</label>
                <input
                  type="text"
                  value={form.target_satuan}
                  onChange={(e) => setForm({ ...form, target_satuan: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                  placeholder="Optional battalion or unit"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-slate-700">Target roles</label>
                <div className="flex flex-wrap gap-3">
                  {roleOptions.map((role) => {
                    const key = `target_${role.value}` as 'target_admin' | 'target_komandan' | 'target_prajurit';
                    return (
                      <label key={role.value} className="inline-flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={form[key]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                          className="h-4 w-4 rounded border-slate-300 text-blue-600"
                        />
                        {role.label}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.is_pinned}
                  onChange={(e) => setForm({ ...form, is_pinned: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Pin announcement
              </label>
              <Button text="Publish" className="bg-green-600 hover:bg-green-700" onClick={handleSubmit} />
              <Button text="Cancel" className="bg-slate-400 hover:bg-slate-500" onClick={() => setShowCreate(false)} />
            </div>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
          </Card>
        )}

        <Card title={`Announcements (${announcements.length})`}>
          {loading ? (
            <p>Loading announcements…</p>
          ) : announcements.length === 0 ? (
            <p>No announcements available.</p>
          ) : (
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="rounded border border-slate-200 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        {announcement.is_pinned ? <span>📌 Pinned</span> : null}
                        <span>{new Date(announcement.created_at).toLocaleDateString()}</span>
                      </div>
                      <h2 className="mt-2 text-lg font-semibold text-slate-900">{announcement.judul}</h2>
                      <p className="mt-2 text-sm text-slate-700 whitespace-pre-line">{announcement.isi}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                        {announcement.target_role?.map((role) => (
                          <span key={role} className="rounded bg-slate-100 px-2 py-1">{role}</span>
                        ))}
                        {announcement.target_satuan ? (
                          <span className="rounded bg-slate-100 px-2 py-1">{announcement.target_satuan}</span>
                        ) : null}
                      </div>
                    </div>
                    <div className="flex flex-shrink-0 gap-2">
                      <button
                        type="button"
                        className="rounded bg-slate-100 px-3 py-2 text-sm text-slate-700 hover:bg-slate-200"
                        onClick={() => void togglePin(announcement.id, announcement.is_pinned)}
                      >
                        {announcement.is_pinned ? 'Unpin' : 'Pin'}
                      </button>
                      <button
                        type="button"
                        className="rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                        onClick={() => void deleteAnnouncement(announcement.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </FeaturePage>
  );
}
