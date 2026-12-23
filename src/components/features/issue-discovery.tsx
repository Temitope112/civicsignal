
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageSquare,
  Plus,
} from "lucide-react";

import { useCommunityIssues } from "@/hooks/use-community-issues";
import type { IssueStatus } from "@/types/issue";

const statusStyles: Record<IssueStatus, string> = {
  Reported: "bg-[#fff1e9] text-[#c56a3e]",
  "In progress": "bg-[#edf1f8] text-[#5876a0]",
  Resolved: "bg-[#e9f3ef] text-resolved",
};

export function IssueDiscovery() {
  const { issues } = useCommunityIssues();

  const recentIssues = issues.slice(0, 4);

  return (
    <section id="explore" className="mt-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
            The neighbourhood pulse
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Issues that matter.
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted">
            See what residents are reporting and how things are progressing.
          </p>
        </div>

        <Link
          href="/report"
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-ink transition-colors hover:text-coral sm:self-auto"
        >
          Report an issue
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-6 py-5">
            <div>
              <h3 className="font-semibold text-ink">Recent reports</h3>
              <p className="mt-1 text-xs text-muted">
                Latest reports in the prototype
              </p>
            </div>

            <span className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-muted">
              {issues.length} reports
            </span>
          </div>

          <div className="divide-y divide-border">
            {recentIssues.length > 0 ? (
              recentIssues.map((issue) => (
                <Link
  href={`/issues/${encodeURIComponent(issue.reference)}`}
  key={issue.id}
  className="block p-6 transition-colors hover:bg-[#faf9f6]"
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

                  <h4 className="mt-4 text-base font-semibold text-ink">
                    {issue.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {issue.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted">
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

                  <p className="mt-4 font-mono text-[10px] tracking-wider text-muted">
                    REF: {issue.reference}
                  </p>
                </Link>
              ))
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="font-medium text-ink">No reports yet.</p>

                <p className="mt-2 text-sm text-muted">
                  Be the first to report an issue in your neighbourhood.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-border p-5">
            <Link
              href="/explore"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-coral"
            >
              Explore all community reports
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <aside className="flex flex-col overflow-hidden rounded-2xl border border-border bg-ink text-white">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">
                  Community map
                </p>

                <h3 className="mt-2 text-xl font-semibold">
                  Activity overview
                </h3>
              </div>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <MapPin size={17} />
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-white/60">
              A visual snapshot of reported neighbourhood activity.
            </p>
          </div>

          <div className="relative mx-5 min-h-[270px] overflow-hidden rounded-xl bg-[#e7e7dc]">
            <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(#aab5a5_1px,transparent_1px),linear-gradient(90deg,#aab5a5_1px,transparent_1px)] [background-size:28px_28px]" />

            <div className="absolute -left-10 top-24 h-5 w-[130%] rotate-[-18deg] border-y-[3px] border-white bg-[#d4d5c9]" />

            <div className="absolute -left-8 top-44 h-4 w-[130%] rotate-[24deg] border-y-[3px] border-white bg-[#d4d5c9]" />

            <div className="absolute left-[38%] top-[-30px] h-[140%] w-4 rotate-[32deg] border-x-[3px] border-white bg-[#d4d5c9]" />

            <div className="absolute left-[72%] top-[-30px] h-[140%] w-3 rotate-[-20deg] border-x-[3px] border-white bg-[#d4d5c9]" />

            <div className="absolute left-[22%] top-[28%] h-3 w-3 rounded-full border-2 border-white bg-[#e76f51] shadow-lg" />

            <div className="absolute left-[66%] top-[42%] h-3 w-3 rounded-full border-2 border-white bg-[#e76f51] shadow-lg" />

            <div className="absolute left-[48%] top-[70%] h-3 w-3 rounded-full border-2 border-white bg-[#3d8b75] shadow-lg" />

            <div className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1.5 text-[10px] font-semibold text-ink shadow-sm">
              Illustrative community map
            </div>
          </div>

          <div className="mt-auto p-6">
            <div className="flex items-center gap-5 text-xs text-white/70">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                Active
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-resolved" />
                Resolved
              </span>
            </div>

            <Link
              href="/explore"
              className="mt-5 flex h-11 items-center justify-center gap-2 rounded-lg bg-white/10 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Explore neighbourhood
              <Plus size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
