"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileSearch,
  MapPin,
  Search,
} from "lucide-react";

import { communityIssues } from "@/data/issues";
import {
  getStoredIssuesSnapshot,
  subscribeToStoredIssues,
} from "@/lib/issue-storage";
import type { CommunityIssue, IssueStatus } from "@/types/issue";

const statusStyles: Record<IssueStatus, string> = {
  Reported: "bg-[#fff1e9] text-[#c56a3e]",
  "In progress": "bg-[#edf1f8] text-[#5876a0]",
  Resolved: "bg-[#e9f3ef] text-resolved",
};

const timelineStages = [
  {
    title: "Report received",
    description: "The issue has been submitted and recorded.",
  },
  {
    title: "Review and action",
    description: "The issue is being reviewed or addressed.",
  },
  {
    title: "Resolution",
    description: "The reported issue has been resolved.",
  },
];

function getCompletedStages(status: IssueStatus): number {
  switch (status) {
    case "Reported":
      return 1;
    case "In progress":
      return 2;
    case "Resolved":
      return 3;
  }
}

function ReportTimeline({ status }: { status: IssueStatus }) {
  const completedStages = getCompletedStages(status);

  return (
    <div className="mt-8">
      <h3 className="text-sm font-semibold text-ink">Report progress</h3>

      <div className="mt-5 space-y-6">
        {timelineStages.map((stage, index) => {
          const completed = index < completedStages;
          const current = index === completedStages - 1;

          return (
            <div key={stage.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    completed
                      ? "bg-resolved text-white"
                      : "border border-border bg-canvas text-muted"
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <span className="text-xs font-semibold">{index + 1}</span>
                  )}
                </span>

                {index < timelineStages.length - 1 && (
                  <span
                    className={`mt-2 min-h-7 w-px ${
                      index < completedStages - 1
                        ? "bg-resolved"
                        : "bg-border"
                    }`}
                  />
                )}
              </div>

              <div className="pt-1">
                <p className="text-sm font-semibold text-ink">
                  {stage.title}
                  {current && (
                    <span className="ml-2 text-xs font-medium text-resolved">
                      Current stage
                    </span>
                  )}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {stage.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReportDetails({ issue }: { issue: CommunityIssue }) {
  return (
    <article className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-coral">
          {issue.category}
        </span>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            statusStyles[issue.status]
          }`}
        >
          {issue.status}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {issue.title}
      </h2>

      <p className="mt-3 text-sm leading-7 text-muted">
        {issue.description}
      </p>

      {issue.photoDataUrl && (
        <div className="mt-6 overflow-hidden rounded-xl bg-canvas">
          <Image
            src={issue.photoDataUrl}
            alt="Evidence submitted with this report"
            width={800}
            height={500}
            unoptimized
            className="max-h-80 w-full object-contain"
          />
        </div>
      )}

      <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <MapPin size={17} className="mt-0.5 shrink-0 text-muted" />
          <div>
            <p className="text-xs text-muted">Reported location</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {issue.location}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock3 size={17} className="mt-0.5 shrink-0 text-muted" />
          <div>
            <p className="text-xs text-muted">Date reported</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {issue.reportedAt}
            </p>
          </div>
        </div>
      </div>

      <ReportTimeline status={issue.status} />

      <div className="mt-8 rounded-xl bg-canvas p-4">
        <p className="text-xs text-muted">Report reference</p>
        <p className="mt-1 break-all font-mono text-sm font-semibold tracking-wider text-ink">
          {issue.reference}
        </p>
      </div>
    </article>
  );
}

export function IssueTracker() {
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

  const allIssues = useMemo(
    () => [...storedIssues, ...communityIssues],
    [storedIssues],
  );

  const [referenceInput, setReferenceInput] = useState("");
  const [searchedReference, setSearchedReference] = useState("");
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const foundIssue = useMemo(
    () =>
      allIssues.find(
        (issue) =>
          issue.reference.toLowerCase() ===
          searchedReference.trim().toLowerCase(),
      ),
    [allIssues, searchedReference],
  );

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const reference = referenceInput.trim();

    if (!reference) {
      setSearchSubmitted(false);
      setSearchedReference("");
      return;
    }

    setSearchedReference(reference);
    setSearchSubmitted(true);
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
          Report tracking
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Follow your report&apos;s progress.
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          Enter the reference number provided after submission to find
          your report and see its current status.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-7"
      >
        <label
          htmlFor="report-reference"
          className="mb-3 block text-sm font-semibold text-ink"
        >
          Report reference number
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <FileSearch
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="report-reference"
              type="text"
              value={referenceInput}
              onChange={(event) => setReferenceInput(event.target.value)}
              placeholder="e.g. CIV-2026-AB12CD34"
              autoComplete="off"
              spellCheck={false}
              className="h-12 w-full rounded-xl border border-border bg-canvas pl-11 pr-4 font-mono text-sm text-ink outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/10"
            />
          </div>

          <button
            type="submit"
            disabled={!referenceInput.trim()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Find report
            <ArrowRight size={16} />
          </button>
        </div>

        <p className="mt-3 text-xs leading-5 text-muted">
          Enter the complete reference number exactly as it appears in
          your submission confirmation.
        </p>
      </form>

      {searchSubmitted && foundIssue && (
        <ReportDetails issue={foundIssue} />
      )}

      {searchSubmitted && !foundIssue && (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center">
          <Search size={26} className="mx-auto text-muted" />

          <h2 className="mt-4 font-semibold text-ink">
            We couldn&apos;t find that report.
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Check the reference number and try again. Remember that
            locally submitted reports can only be found in the browser
            where they were originally saved.
          </p>
        </div>
      )}

      <p className="mt-8 text-xs leading-5 text-muted">
        Tracking in this prototype uses demonstration data and reports
        saved locally in this browser. It does not connect to public
        authorities or provide live government updates.
      </p>
    </section>
  );
}

