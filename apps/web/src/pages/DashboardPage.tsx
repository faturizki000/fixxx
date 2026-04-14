import { useState } from 'react';
import { Button, Card } from '@karyo-os/ui';
import { useAuth } from '../features/auth/hooks.ts';
import { useGate } from '../features/gate/hooks.ts';
import GatePanel from '../features/gate/components/GatePanel.tsx';

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const { logs, isLoading, error, checkIn, checkOut } = useGate();
  const [nrp, setNrp] = useState('');

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 rounded bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase text-slate-500">Welcome</p>
            <h1 className="text-2xl font-semibold text-slate-900">{user?.name ?? 'Guard'}</h1>
            <p className="text-sm text-slate-600">Role: {user?.role}</p>
          </div>
          <Button text="Logout" onClick={() => void signOut()} />
        </header>

        <Card title="Gate Verification" className="space-y-4">
          <GatePanel
            nrp={nrp}
            onChange={setNrp}
            onCheckIn={() => void checkIn(nrp)}
            onCheckOut={() => void checkOut(nrp)}
          />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </Card>

        <Card title="Recent Gate Logs">
          {isLoading ? (
            <p>Loading logs…</p>
          ) : (
            <ul className="space-y-3">
              {logs.map((log) => (
                <li key={log.id} className="rounded border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium text-slate-900">{log.type}</span>
                    <span className="text-sm text-slate-500">{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-slate-700">User ID: {log.user_id}</p>
                  <p className="text-sm text-slate-700">Verified by: {log.verified_by}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
