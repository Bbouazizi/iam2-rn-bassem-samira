import { useEffect, useState } from 'react';
import { errorMessage } from '@/lib/auth';
import { addExam, deleteGroup, leaveGroup, removeExam, watchExams, type SharedExam } from '@/lib/groups';
import { useGroups } from './useGroups';

export function useGroup(uid: string, groupId: string) {
  const { groups, loading } = useGroups(uid);
  const [exams, setExams] = useState<SharedExam[]>([]);
  const [error, setError] = useState('');
  const group = groups.find((g) => g.id === groupId) ?? null;
  const isMember = group !== null;

  useEffect(() => {
    if (!isMember) return;
    return watchExams(groupId, setExams, (e) => setError(errorMessage(e)));
  }, [groupId, isMember]);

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

  const isOwner = group?.ownerId === uid;
  return {
    group,
    exams,
    loading,
    error,
    isOwner,
    canRemove: (exam: SharedExam) => isOwner || exam.createdBy === uid,
    add: (title: string, dueAt: number) => run(() => addExam(uid, groupId, title, dueAt)),
    remove: (examId: string) => run(() => removeExam(groupId, examId)),
    quit: () => run(() => (isOwner ? deleteGroup(groupId) : leaveGroup(uid, groupId))),
  };
}
