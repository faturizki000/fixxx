import FeaturePage from '../FeaturePage.tsx';

export default function KomandanAttendance() {
  return (
    <FeaturePage title="Komandan Attendance" subtitle="Manage unit attendance and absence records.">
      <p className="text-slate-700">Attendance data is now read through backend services rather than client-side DB access.</p>
    </FeaturePage>
  );
}
