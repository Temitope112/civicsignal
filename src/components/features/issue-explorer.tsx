
"use client";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Clock3,
  MapPin,
  MessageSquare,
  Search,
  X,
} from "lucide-react";

import { communityIssues } from "@/data/issues";
import {
  getStoredIssuesSnapshot,
  subscribeToStoredIssues,
} from "@/lib/issue-storage";
import type {
  CommunityIssue,
  IssueCategory,
  IssueStatus,
} from "@/types/issue";

const categories: IssueCategory[] = [
  "Roads & drainage",
  "Street lighting",
  "Waste management",
  "Public facilities",
];

const statuses: Array<"All" | IssueStatus> = [
  "All",
  "Reported",
  "In progress",
  "Resolved",
];

const statusStyles: Record<IssueStatus, string> = {
  Reported: "bg-[#fff1e9] text-[#c56a3e]",
  "In progress": "bg-[#edf1f8] text-[#5876a0]",
  Resolved: "bg-[#e9f3ef] text-resolved",
};

export function IssueExplorer() {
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

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] =
    useState<"All" | IssueStatus>("All");

  const allIssues = useMemo(
    () => [...storedIssues, ...communityIssues],
    [storedIssues],
  );

  const filteredIssues = useMemo(() => {
    const query = search.trim().toLowerCase();

    return allIssues.filter((issue) => {
      const matchesSearch =
        !query ||
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query) ||
        issue.location.toLowerCase().includes(query) ||
        issue.reference.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All" ||
        issue.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" ||
        issue.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [allIssues, search, selectedCategory, selectedStatus]);

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedStatus !== "All";

  function clearFilters() {
    setSearch("");
    setSelectedCategory("All");
    setSelectedStatus("All");
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
          Community reports
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Explore neighbourhood issues.
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          Discover what residents are reporting, find issues in your area,
          and follow their progress towards resolution.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="relative">
          <Search
            size={19}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by issue, location or reference..."
            aria-label="Search community reports"
            className="h-12 w-full rounded-xl border border-border bg-canvas pl-11 pr-4 text-sm text-ink outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/10"
          />
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Filter by status
          </p>

          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={selectedStatus === status}
                onClick={() => setSelectedStatus(status)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedStatus === status
                    ? "border-ink bg-ink text-white"
                    : "border-border bg-white text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <label
              htmlFor="issue-category"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
            >
              Filter by category
            </label>

            <select
              id="issue-category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-coral"
            >
              <option value="All">All categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-10 items-center gap-2 self-start text-sm font-medium text-muted transition-colors hover:text-coral sm:self-end"
            >
              <X size={15} />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">
            Community activity
          </h2>

          <p className="mt-1 text-xs text-muted">
            Showing {filteredIssues.length} of {allIssues.length} reports
          </p>
        </div>
      </div>

      {filteredIssues.length > 0 ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {filteredIssues.map((issue) => (
            <Link
  href={`/issues/${encodeURIComponent(issue.reference)}`}
  key={issue.id}
  className="block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-[#d5d2c9] sm:p-6"
>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-coral">
                  {issue.category}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[issue.status]}`}
                >
                  {issue.status}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                {issue.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                {issue.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} />
                  {issue.location}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock3 size={14} />
                  {issue.reportedAt}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare size={14} />
                  {issue.supporters} supporters
                </span>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <p className="font-mono text-[10px] tracking-wider text-muted">
                  REF: {issue.reference}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
          <Search size={25} className="mx-auto text-muted" />

          <h3 className="mt-4 font-semibold text-ink">
            No matching reports found
          </h3>

          <p className="mt-2 text-sm text-muted">
            Try another search term or adjust your filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 text-sm font-semibold text-coral hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      <p className="mt-8 text-xs leading-5 text-muted">
        This prototype combines illustrative demonstration reports with
        reports submitted locally in this browser. Local submissions are
        not transmitted to public authorities or shared with other users.
      </p>
    </section>
  );
}
