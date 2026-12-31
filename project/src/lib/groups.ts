import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { firebase } from './firebase';

export type StudyGroup = {
  id: string;
  name: string;
  subject: string;
  ownerId: string;
  memberIds: string[];
};

export type SharedExam = { id: string; title: string; dueAt: number; createdBy: string };

const groupsRef = () => collection(firebase().db, 'studyGroups');
const groupRef = (id: string) => doc(firebase().db, 'studyGroups', id);
const examsRef = (groupId: string) => collection(groupRef(groupId), 'exams');

export function watchGroups(uid: string, onData: (groups: StudyGroup[]) => void, onError: (e: Error) => void) {
  return onSnapshot(
    query(groupsRef(), where('memberIds', 'array-contains', uid)),
    (snapshot) => {
      const groups = snapshot.docs.map((d) => ({ ...(d.data() as Omit<StudyGroup, 'id'>), id: d.id }));
      onData(groups.sort((a, b) => a.name.localeCompare(b.name)));
    },
    onError,
  );
}

export function watchExams(groupId: string, onData: (exams: SharedExam[]) => void, onError: (e: Error) => void) {
  return onSnapshot(
    examsRef(groupId),
    (snapshot) => {
      const exams = snapshot.docs.map((d) => ({ ...(d.data() as Omit<SharedExam, 'id'>), id: d.id }));
      onData(exams.sort((a, b) => a.dueAt - b.dueAt));
    },
    onError,
  );
}

export async function createGroup(uid: string, name: string, subject: string) {
  await addDoc(groupsRef(), { name, subject, ownerId: uid, memberIds: [uid], createdAt: serverTimestamp() });
}

export async function joinGroup(uid: string, code: string) {
  await updateDoc(groupRef(code), { memberIds: arrayUnion(uid) });
}

export async function leaveGroup(uid: string, groupId: string) {
  await updateDoc(groupRef(groupId), { memberIds: arrayRemove(uid) });
}

export async function deleteGroup(groupId: string) {
  const exams = await getDocs(examsRef(groupId));
  const batch = writeBatch(firebase().db);
  exams.forEach((exam) => batch.delete(exam.ref));
  batch.delete(groupRef(groupId));
  await batch.commit();
}

export async function addExam(uid: string, groupId: string, title: string, dueAt: number) {
  await addDoc(examsRef(groupId), { title, dueAt, createdBy: uid, createdAt: serverTimestamp() });
}

export async function removeExam(groupId: string, examId: string) {
  await deleteDoc(doc(examsRef(groupId), examId));
}
