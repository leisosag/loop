import { db } from './db';

/**
 * Minimal repository over the key/value table. Components and composables
 * should go through these functions instead of touching Dexie directly,
 * so persistence details stay isolated from the rest of the app.
 */
export async function getStoredValue<T>(key: string): Promise<T | undefined> {
  const record = await db.keyValue.get(key);
  return record?.value as T | undefined;
}

export async function setStoredValue<T>(key: string, value: T): Promise<void> {
  await db.keyValue.put({ key, value });
}
