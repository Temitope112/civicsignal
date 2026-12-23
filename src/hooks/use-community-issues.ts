"use client";

import { useMemo, useSyncExternalStore } from "react";

import { communityIssues } from "@/data/issues";
import {
  getStoredIssuesSnapshot,
  subscribeToStoredIssues,
} from "@/lib/issue-storage";
import type { CommunityIssue } from "@/types/issue";

export function useCommunityIssues() {
  const storedIssuesSnapshot = useSyncExternalStore(
    subscribeToStoredIssues,
    getStoredIssuesSnapshot,
    () => "[]",
  );

  const storedIssues = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(storedIssuesSnapshot);

      return Array.isArray(parsed)
        ? (parsed as CommunityIssue[])
        : [];
    } catch {
      return [];
    }
  }, [storedIssuesSnapshot]);

  const issues = useMemo(
    () => [...storedIssues, ...communityIssues],
    [storedIssues],
  );

  return {
    issues,
    localIssuesCount: storedIssues.length,
    demonstrationIssuesCount: communityIssues.length,
  };
}

