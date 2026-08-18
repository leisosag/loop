import Dexie, { type Table } from 'dexie';

/**
 * Generic key/value record used for app-wide settings that don't yet
 * deserve their own table (e.g. theme preference, onboarding flags).
 * Habit-specific tables will be added here once the domain model exists.
 */
export interface KeyValueRecord {
  key: string;
  value: unknown;
}

class LoopDatabase extends Dexie {
  keyValue!: Table<KeyValueRecord, string>;

  constructor() {
    super('loop-db');

    this.version(1).stores({
      keyValue: 'key',
    });
  }
}

export const db = new LoopDatabase();
