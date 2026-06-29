import { describe, expect, it } from "vitest";
import {
  SESSION_KEY,
  clearSession,
  createPersistedSession,
  loadSession,
  saveSession
} from "./session";

class MemoryStorage implements Storage {
  private values = new Map<string, string>();

  get length() {
    return this.values.size;
  }

  clear() {
    this.values.clear();
  }

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  key(index: number) {
    return Array.from(this.values.keys())[index] ?? null;
  }

  removeItem(key: string) {
    this.values.delete(key);
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

describe("session persistence", () => {
  it("saves and loads a valid session", () => {
    const storage = new MemoryStorage();
    const session = createPersistedSession("ice-breaker", ["ice-breaker-01"], 0);

    expect(saveSession(session, storage)).toBe(true);
    expect(loadSession(storage)).toEqual(session);
  });

  it("ignores invalid versions", () => {
    const storage = new MemoryStorage();
    storage.setItem(
      SESSION_KEY,
      JSON.stringify({
        version: 2,
        categoryId: "ice-breaker",
        shuffledCardIds: ["ice-breaker-01"],
        currentIndex: 0,
        savedAt: new Date().toISOString()
      })
    );

    expect(loadSession(storage)).toBeNull();
  });

  it("ignores corrupted JSON", () => {
    const storage = new MemoryStorage();
    storage.setItem(SESSION_KEY, "{bad-json");

    expect(loadSession(storage)).toBeNull();
  });

  it("tolerates unavailable storage", () => {
    const session = createPersistedSession("ice-breaker", ["ice-breaker-01"], 0);

    expect(loadSession(null)).toBeNull();
    expect(saveSession(session, null)).toBe(false);
    expect(clearSession(null)).toBe(false);
  });
});
