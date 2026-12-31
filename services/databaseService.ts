import { getFirestoreDb } from './firebaseConfig';

/**
 * MindfulMe — User-Scoped Firestore Database Service
 * All data is stored under `users/{userId}/...` to guarantee privacy.
 */

export type UserSubcollection =
  | 'screenTime'
  | 'detoxSchedules'
  | 'moodEntries'
  | 'sleepRecords'
  | 'challenges'
  | 'achievements';

function assertUserId(userId: string): void {
  if (!userId || !userId.trim()) {
    throw new Error('Authenticated userId is required for database access.');
  }
}

export async function saveUserProfile(
  userId: string,
  profile: { name: string; email: string; dailyLimitMinutes?: number }
): Promise<void> {
  assertUserId(userId);
  const db = getFirestoreDb();
  if (!db) return;

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { doc, setDoc } = require('firebase/firestore');
  await setDoc(
    doc(db, 'users', userId),
    {
      ...profile,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

export async function saveUserRecord<T extends Record<string, unknown>>(
  userId: string,
  subcollection: UserSubcollection,
  recordId: string,
  data: T
): Promise<void> {
  assertUserId(userId);
  const db = getFirestoreDb();
  if (!db) return;

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { doc, setDoc } = require('firebase/firestore');
  await setDoc(
    doc(db, 'users', userId, subcollection, recordId),
    {
      ...data,
      userId,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

export async function getUserRecords<T>(
  userId: string,
  subcollection: UserSubcollection
): Promise<T[]> {
  assertUserId(userId);
  const db = getFirestoreDb();
  if (!db) return [];

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { collection, getDocs } = require('firebase/firestore');
  const snapshot = await getDocs(collection(db, 'users', userId, subcollection));
  return snapshot.docs.map((d: { id: string; data: () => T }) => ({
    id: d.id,
    ...d.data(),
  }));
}
