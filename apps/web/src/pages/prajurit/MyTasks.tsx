import FeaturePage from '../FeaturePage.tsx';

export default function MyTasks() {
  return (
    <FeaturePage title="My Tasks" subtitle="View assigned tasks and updates.">
      <p className="text-slate-700">Tasks are managed through the backend service layer to ensure consistency.</p>
    </FeaturePage>
  );
}
