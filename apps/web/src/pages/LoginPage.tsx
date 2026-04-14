import { Card } from '@karyo-os/ui';
import LoginForm from '../features/auth/components/LoginForm.tsx';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <Card className="w-full max-w-md p-6">
        <h1 className="mb-4 text-2xl font-bold text-slate-900">Karyo OS Guard Login</h1>
        <LoginForm />
      </Card>
    </div>
  );
}
