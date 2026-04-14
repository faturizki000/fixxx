import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="rounded-xl bg-white p-10 shadow-lg text-center">
        <h1 className="text-5xl font-bold text-slate-900">404</h1>
        <p className="mt-4 text-slate-600">Halaman tidak ditemukan.</p>
        <Link to="/dashboard" className="mt-6 inline-block rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
          Kembali ke dashboard
        </Link>
      </div>
    </div>
  );
}
