import { Button } from '@karyo-os/ui';

import type { ChangeEvent } from 'react';

interface GatePanelProps {
  nrp: string;
  onChange: (value: string) => void;
  onCheckIn: () => void;
  onCheckOut: () => void;
}

export default function GatePanel({ nrp, onChange, onCheckIn, onCheckOut }: GatePanelProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <input
          className="w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          value={nrp}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
          placeholder="Enter NRP or scan QR"
        />
        <div className="flex gap-3">
          <Button text="Check In" onClick={onCheckIn} />
          <Button text="Check Out" onClick={onCheckOut} />
        </div>
      </div>
    </div>
  );
}
