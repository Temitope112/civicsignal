import type { CommunityIssue } from "@/types/issue";

const STORAGE_KEY = "civicsignal-community-issues";
const STORAGE_EVENT = "civicsignal:issues-updated";
const EMPTY_SNAPSHOT = "[]";

export function subscribeToStoredIssues(
  onStoreChange: () => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

export function getStoredIssuesSnapshot(): string {
  if (typeof window === "undefined") {
    return EMPTY_SNAPSHOT;
  }

  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

export function getStoredIssues(): CommunityIssue[] {
  try {
    const parsed: unknown = JSON.parse(getStoredIssuesSnapshot());

    return Array.isArray(parsed) ? (parsed as CommunityIssue[]) : [];
  } catch {
    return [];
  }
}

export function saveCommunityIssue(issue: CommunityIssue): void {
  const existingIssues = getStoredIssues();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([issue, ...existingIssues]),
  );

  window.dispatchEvent(new Event(STORAGE_EVENT));
}
