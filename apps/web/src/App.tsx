import { BrowserRouter } from 'react-router-dom';
import { Router } from './router.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Router />
      </div>
    </BrowserRouter>
  );
}
