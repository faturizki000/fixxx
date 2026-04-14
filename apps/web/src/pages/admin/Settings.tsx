import FeaturePage from '../FeaturePage.tsx';

export default function Settings() {
  return (
    <FeaturePage title="Settings" subtitle="Application configuration and system controls.">
      <p className="text-slate-700">System settings are protected behind authenticated API endpoints.</p>
    </FeaturePage>
  );
}
