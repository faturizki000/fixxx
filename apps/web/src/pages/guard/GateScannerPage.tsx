import FeaturePage from '../FeaturePage.tsx';

export default function GateScannerPage() {
  return (
    <FeaturePage title="Gate Scanner" subtitle="Scan and verify entry QR codes securely.">
      <p className="text-slate-700">Gate scanning is routed through backend validation and audit recording.</p>
    </FeaturePage>
  );
}
