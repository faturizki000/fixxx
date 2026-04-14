import FeaturePage from '../FeaturePage.tsx';

export default function Profile() {
  return (
    <FeaturePage title="Profile" subtitle="Manage your profile and credentials.">
      <p className="text-slate-700">Profile updates are secured through backend validation and storage.</p>
    </FeaturePage>
  );
}
