import { useEffect, useState } from 'react';
import { errorMessage } from '@/lib/auth';
import { createGroup, joinGroup, watchGroups, type StudyGroup } from '@/lib/groups';

export function useGroups(uid: string) {
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(
    () =>
      watchGroups(
        uid,
        (next) => {
          setGroups(next);
          setLoading(false);
        },
        (e) => {
          setError(errorMessage(e));
          setLoading(false);
        },
      ),
    [uid],
  );

  async function create(name: string, subject: string) {
    setError('');
    try {
      await createGroup(uid, name, subject);
      return true;
    } catch (e) {
      setError(errorMessage(e));
      return false;
    }
  }

  async function join(code: string) {
    setError('');
    if (groups.some((g) => g.id === code)) {
      setError('Vous êtes déjà membre de ce groupe.');
      return false;
    }
    if (!/^[A-Za-z0-9]{20}$/.test(code)) {
      setError('Code de groupe invalide.');
      return false;
    }
    try {
      await joinGroup(uid, code);
      return true;
    } catch {
      setError('Impossible de rejoindre ce groupe : vérifiez le code et la connexion.');
      return false;
    }
  }

  return { groups, loading, error, create, join };
}
