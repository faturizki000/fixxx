import type { ReactNode } from 'react';

interface FeaturePageProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function FeaturePage({ title, subtitle, children }: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-900">{title}</h1>
          {subtitle ? <p className="mt-2 text-slate-600">{subtitle}</p> : null}
        </header>
        <main className="rounded bg-white p-6 shadow-sm">{children}</main>
      </div>
    </div>
  );
}
