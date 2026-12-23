
"use client";

import { BarChart3, Layers3 } from "lucide-react";

import { useCommunityIssues } from "@/hooks/use-community-issues";
import type { IssueCategory, IssueStatus } from "@/types/issue";

const statuses: {
  label: IssueStatus;
  color: string;
  trackColor: string;
}[] = [
  {
    label: "Reported",
    color: "bg-[#E7A34B]",
    trackColor: "bg-[#F7EBDD]",
  },
  {
    label: "In progress",
    color: "bg-[#5989A5]",
    trackColor: "bg-[#E7EFF3]",
  },
  {
    label: "Resolved",
    color: "bg-resolved",
    trackColor: "bg-[#E9F3EF]",
  },
];

const categories: IssueCategory[] = [
  "Roads & drainage",
  "Street lighting",
  "Waste management",
  "Public facilities",
];

export function CommunityDashboard() {
  const { issues } = useCommunityIssues();

  const totalReports = issues.length;

  const statusBreakdown = statuses.map((status) => {
    const count = issues.filter(
      (issue) => issue.status === status.label,
    ).length;

    return {
      ...status,
      count,
      percentage:
        totalReports > 0
          ? Math.round((count / totalReports) * 100)
          : 0,
    };
  });

  const categoryBreakdown = categories.map((category) => {
    const count = issues.filter(
      (issue) => issue.category === category,
    ).length;

    return {
      label: category,
      count,
      percentage:
        totalReports > 0
          ? Math.round((count / totalReports) * 100)
          : 0,
    };
  });

  return (
    <section className="mt-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-resolved">
            <BarChart3 size={17} />
            <span>Community insights</span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Understanding the reports.
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            A breakdown of the issues recorded in the CivicSignal prototype
            and their current reported statuses.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted">
          <Layers3 size={16} />
          <span>{totalReports} total reports</span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Status breakdown */}
        <article className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
          <div className="mb-7">
            <h3 className="text-lg font-semibold text-ink">
              Report status
            </h3>
            <p className="mt-1 text-sm text-muted">
              How reports are progressing.
            </p>
          </div>

          <div className="space-y-7">
            {statusBreakdown.map((status) => (
              <div key={status.label}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-ink">
                    {status.label}
                  </span>

                  <span className="text-sm tabular-nums text-muted">
                    {status.count}
                    <span className="ml-2 text-xs">
                      ({status.percentage}%)
                    </span>
                  </span>
                </div>

                <div
                  className={`h-2 overflow-hidden rounded-full ${status.trackColor}`}
                  role="progressbar"
                  aria-label={`${status.label} reports`}
                  aria-valuenow={status.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${status.color}`}
                    style={{ width: `${status.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Category breakdown */}
        <article className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
          <div className="mb-7">
            <h3 className="text-lg font-semibold text-ink">
              Issue categories
            </h3>
            <p className="mt-1 text-sm text-muted">
              The types of issues represented in the reports.
            </p>
          </div>

          <div className="space-y-6">
            {categoryBreakdown.map((category) => (
              <div
                key={category.label}
                className="flex items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="truncate text-sm font-medium text-ink">
                      {category.label}
                    </span>

                    <span className="shrink-0 text-sm tabular-nums text-muted">
                      {category.count}
                    </span>
                  </div>

                  <div
                    className="h-1.5 overflow-hidden rounded-full bg-canvas"
                    role="progressbar"
                    aria-label={`${category.label} reports`}
                    aria-valuenow={category.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-ink transition-all duration-500"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        These breakdowns reflect demonstration data and reports saved locally
        in this browser. They are not verified statistics from public
        authorities.
      </p>
    </section>
  );
}
