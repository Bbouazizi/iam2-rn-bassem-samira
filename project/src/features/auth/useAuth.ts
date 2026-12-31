import { useEffect, useState } from 'react';
import { errorMessage, signIn, signOut, signUp, watchUser, type User } from '@/lib/auth';
import { isFirebaseConfigured } from '@/lib/firebase';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return watchUser((next) => {
      setUser(next);
      setLoading(false);
    });
  }, []);

  async function run(action: () => Promise<void>) {
    setError('');
    try {
      await action();
      return true;
    } catch (e) {
      setError(errorMessage(e));
      return false;
    }
  }

  return {
    user,
    loading,
    error,
    configured: isFirebaseConfigured,
    signIn: (email: string, password: string) => run(() => signIn(email, password)),
    signUp: (email: string, password: string) => run(() => signUp(email, password)),
    signOut: () => run(signOut),
  };
}
