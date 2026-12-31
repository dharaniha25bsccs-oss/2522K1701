/**
 * MindfulMe — Secure Authentication Service
 * Uses expo-secure-store when available, with an in-memory fallback
 * for environments where native secure storage is not present.
 */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface StoredUserRecord extends AuthUser {
  password: string;
}

const USERS_KEY = 'mindfulme_users';
const SESSION_KEY = 'mindfulme_session';

// In-memory fallback for non-native / test environments
const memoryStore: Record<string, string> = {};

async function setSecureItem(key: string, value: string): Promise<void> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const SecureStore = require('expo-secure-store');
    if (SecureStore?.setItemAsync) {
      await SecureStore.setItemAsync(key, value);
      return;
    }
  } catch {
    // Fallback to memoryStore
  }
  memoryStore[key] = value;
}

async function getSecureItem(key: string): Promise<string | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const SecureStore = require('expo-secure-store');
    if (SecureStore?.getItemAsync) {
      return await SecureStore.getItemAsync(key);
    }
  } catch {
    // Fallback to memoryStore
  }
  return memoryStore[key] ?? null;
}

async function deleteSecureItem(key: string): Promise<void> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const SecureStore = require('expo-secure-store');
    if (SecureStore?.deleteItemAsync) {
      await SecureStore.deleteItemAsync(key);
      return;
    }
  } catch {
    // Fallback to memoryStore
  }
  delete memoryStore[key];
}

async function getStoredUsers(): Promise<StoredUserRecord[]> {
  const raw = await getSecureItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as StoredUserRecord[];
  } catch {
    return [];
  }
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const normalizedEmail = data.email.trim().toLowerCase();
  const users = await getStoredUsers();

  const existing = users.find((u) => u.email === normalizedEmail);
  if (existing) {
    throw new Error('An account with this email already exists.');
  }

  const newUser: StoredUserRecord = {
    id: `user_${Date.now()}`,
    name: data.name.trim(),
    email: normalizedEmail,
    password: data.password,
  };

  await setSecureItem(USERS_KEY, JSON.stringify([...users, newUser]));

  const publicUser: AuthUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
  };
  await setSecureItem(SESSION_KEY, JSON.stringify(publicUser));
  return publicUser;
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const users = await getStoredUsers();

  const matched = users.find(
    (u) => u.email === normalizedEmail && u.password === password
  );

  if (!matched) {
    throw new Error('Invalid email or password. Please try again.');
  }

  const publicUser: AuthUser = {
    id: matched.id,
    name: matched.name,
    email: matched.email,
  };
  await setSecureItem(SESSION_KEY, JSON.stringify(publicUser));
  return publicUser;
}

export async function logoutUser(): Promise<void> {
  await deleteSecureItem(SESSION_KEY);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const raw = await getSecureItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}
