import type { CategoryId, PersistedSession } from "../types";

export const SESSION_KEY = "deep-talk-card.session.v1";
export const SESSION_VERSION = 1;

const categoryIds: CategoryId[] = [
  "ice-breaker",
  "intimacy-romance",
  "future-planning"
];

function resolveStorage(storage?: Storage | null): Storage | null {
  if (storage !== undefined) {
    return storage;
  }

  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === "string" && categoryIds.includes(value as CategoryId);
}

export function isPersistedSession(value: unknown): value is PersistedSession {
  if (!value || typeof value !== "object") {
    return false;
  }

  const session = value as Partial<PersistedSession>;

  return (
    session.version === SESSION_VERSION &&
    isCategoryId(session.categoryId) &&
    Array.isArray(session.shuffledCardIds) &&
    session.shuffledCardIds.length > 0 &&
    session.shuffledCardIds.every((id) => typeof id === "string") &&
    Number.isInteger(session.currentIndex) &&
    typeof session.currentIndex === "number" &&
    session.currentIndex >= 0 &&
    session.currentIndex < session.shuffledCardIds.length &&
    typeof session.savedAt === "string"
  );
}

export function loadSession(storage?: Storage | null): PersistedSession | null {
  const targetStorage = resolveStorage(storage);

  if (!targetStorage) {
    return null;
  }

  try {
    const rawSession = targetStorage.getItem(SESSION_KEY);

    if (!rawSession) {
      return null;
    }

    const parsedSession = JSON.parse(rawSession);
    return isPersistedSession(parsedSession) ? parsedSession : null;
  } catch {
    return null;
  }
}

export function saveSession(
  session: PersistedSession,
  storage?: Storage | null
): boolean {
  const targetStorage = resolveStorage(storage);

  if (!targetStorage) {
    return false;
  }

  try {
    targetStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

export function clearSession(storage?: Storage | null): boolean {
  const targetStorage = resolveStorage(storage);

  if (!targetStorage) {
    return false;
  }

  try {
    targetStorage.removeItem(SESSION_KEY);
    return true;
  } catch {
    return false;
  }
}

export function createPersistedSession(
  categoryId: CategoryId,
  shuffledCardIds: string[],
  currentIndex: number
): PersistedSession {
  return {
    version: SESSION_VERSION,
    categoryId,
    shuffledCardIds,
    currentIndex,
    savedAt: new Date().toISOString()
  };
}
