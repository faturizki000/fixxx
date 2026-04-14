import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Button, Input } from '@karyo-os/ui';
import { useAuthStore } from '../store.js';

export default function LoginForm() {
  const { signIn, error, loading } = useAuthStore();
  const [nrp, setNrp] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await signIn(nrp, password);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input label="NRP" value={nrp} onChange={(event: ChangeEvent<HTMLInputElement>) => setNrp(event.target.value)} />
      <Input label="Password" type="password" value={password} onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button text={loading ? 'Signing in...' : 'Sign In'} disabled={loading} />
    </form>
  );
}
