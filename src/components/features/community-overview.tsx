"use client";

import { Activity, ArrowUpRight, MapPin } from "lucide-react";

import { useCommunityIssues } from "@/hooks/use-community-issues";

export function CommunityOverview() {
  const {
    issues,
    localIssuesCount,
    demonstrationIssuesCount,
  } = useCommunityIssues();

  const totalReports = issues.length;

  const resolvedCount = issues.filter(
    (issue) => issue.status === "Resolved",
  ).length;

  const inProgressCount = issues.filter(
    (issue) => issue.status === "In progress",
  ).length;

  const resolutionRate =
    totalReports > 0
      ? Math.round((resolvedCount / totalReports) * 100)
      : 0;

  const stats = [
    {
      label: "Prototype reports",
      value: totalReports,
      detail: "Reports in the current prototype dataset",
      icon: Activity,
    },
    {
      label: "Resolved",
      value: resolvedCount,
      detail: "Reports marked as resolved",
      icon: ArrowUpRight,
    },
    {
      label: "In progress",
      value: inProgressCount,
      detail: "Reports currently being worked on",
      icon: MapPin,
    },
  ];

  return (
    <section id="overview" className="pt-12 sm:pt-16">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-resolved" />
            <span className="text-xs font-medium text-muted">
              Community activity
            </span>
          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Your neighbourhood,
            <br />
            <span className="text-muted">in focus.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-muted">
            See what needs attention, follow the progress of local reports,
            and help make your community a better place.
          </p>
        </div>

        <div className="flex items-center gap-2 pb-1 text-sm text-muted">
          <MapPin size={17} />
          <span>Community overview</span>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted">
                  {stat.label}
                </p>

                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-canvas text-ink">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <h2 className="text-4xl font-semibold tracking-tight text-ink">
                  {stat.value}
                </h2>

                {stat.label === "Resolved" && (
                  <span className="mb-1 rounded-full bg-[#e9f3ef] px-2.5 py-1 text-xs font-semibold text-resolved">
                    {resolutionRate}% resolved
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-muted">{stat.detail}</p>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        Prototype data: {demonstrationIssuesCount} demonstration reports and{" "}
        {localIssuesCount} reports saved in this browser. These figures do not
        represent verified community-wide statistics.
      </p>
    </section>
  );
}
