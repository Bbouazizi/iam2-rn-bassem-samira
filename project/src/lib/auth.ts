import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { firebase } from './firebase';

export type User = { uid: string; email: string | null };

export function watchUser(onChange: (user: User | null) => void) {
  return onAuthStateChanged(firebase().auth, (u) => onChange(u ? { uid: u.uid, email: u.email } : null));
}

export async function signIn(email: string, password: string) {
  await signInWithEmailAndPassword(firebase().auth, email, password);
}

export async function signUp(email: string, password: string) {
  await createUserWithEmailAndPassword(firebase().auth, email, password);
}

export async function signOut() {
  await firebaseSignOut(firebase().auth);
}

const messages: Record<string, string> = {
  'auth/invalid-email': 'Adresse email invalide.',
  'auth/invalid-credential': 'Email ou mot de passe incorrect.',
  'auth/email-already-in-use': 'Un compte existe déjà avec cet email.',
  'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
  'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard.',
  'auth/network-request-failed': 'Pas de connexion internet.',
  'permission-denied': 'Accès refusé.',
  unavailable: 'Pas de connexion internet.',
};

export function errorMessage(error: unknown) {
  if (error instanceof FirebaseError) return messages[error.code] ?? `Erreur Firebase (${error.code}).`;
  return error instanceof Error ? error.message : 'Une erreur est survenue.';
}
