import FeaturePage from '../FeaturePage.tsx';

export default function ShiftSchedule() {
  return (
    <FeaturePage title="Shift Schedule" subtitle="Plan and review guard schedules.">
      <p className="text-slate-700">Shift scheduling is managed through backend services rather than direct client DB access.</p>
    </FeaturePage>
  );
}
