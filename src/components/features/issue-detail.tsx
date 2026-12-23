
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  MessageSquare,
} from "lucide-react";

import { useCommunityIssues } from "@/hooks/use-community-issues";
import type { IssueStatus } from "@/types/issue";

const statusStyles: Record<IssueStatus, string> = {
  Reported: "bg-[#fff1e9] text-[#c56a3e]",
  "In progress": "bg-[#edf1f8] text-[#5876a0]",
  Resolved: "bg-[#e9f3ef] text-resolved",
};

const timelineStages = [
  {
    title: "Report received",
    description: "The report has been submitted and recorded.",
  },
  {
    title: "Review and action",
    description: "The reported issue is being reviewed or addressed.",
  },
  {
    title: "Resolution",
    description: "The reported issue has been marked as resolved.",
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

function ReportProgress({ status }: { status: IssueStatus }) {
  const completedStages = getCompletedStages(status);

  return (
    <section className="mt-10 border-t border-border pt-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
          Progress
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink">
          Report status
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Follow the recorded progress of this report.
        </p>
      </div>

      <div className="mt-7 space-y-6">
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
                    <span className="text-xs font-semibold">
                      {index + 1}
                    </span>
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
    </section>
  );
}

export function IssueDetail({ reference }: { reference: string }) {
  const { issues } = useCommunityIssues();

  const issue = issues.find(
    (item) =>
      item.reference.toLowerCase() === reference.trim().toLowerCase(),
  );

  if (!issue) {
    return (
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface px-6 py-14 text-center">
          <FileText size={30} className="mx-auto text-muted" />

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-coral">
            Report not found
          </p>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
            We couldn&apos;t find this report.
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted">
            The reference may be incorrect, or this report may have been
            submitted in another browser. Check the reference and try again.
          </p>

          <Link
            href="/explore"
            className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
          >
            Explore reports
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <Link
        href="/explore"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-coral"
      >
        <ArrowLeft size={16} />
        Back to community reports
      </Link>

      <div className="mt-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
          Community report
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-canvas px-3 py-1.5 text-xs font-semibold text-muted">
            {issue.category}
          </span>

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[issue.status]}`}
          >
            {issue.status}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {issue.title}
        </h1>

        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          {issue.description}
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-ink">
            Report information
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-muted" />

              <div>
                <p className="text-xs text-muted">Reported location</p>
                <p className="mt-1 text-sm font-medium leading-6 text-ink">
                  {issue.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CalendarDays
                size={18}
                className="mt-0.5 shrink-0 text-muted"
              />

              <div>
                <p className="text-xs text-muted">Date reported</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {issue.reportedAt}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageSquare
                size={18}
                className="mt-0.5 shrink-0 text-muted"
              />

              <div>
                <p className="text-xs text-muted">Supporters</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {issue.supporters}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock3 size={18} className="mt-0.5 shrink-0 text-muted" />

              <div>
                <p className="text-xs text-muted">Current status</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {issue.status}
                </p>
              </div>
            </div>
          </div>

          {issue.photoDataUrl && (
            <div className="mt-8 border-t border-border pt-7">
              <h3 className="text-sm font-semibold text-ink">
                Submitted evidence
              </h3>

              <div className="mt-4 overflow-hidden rounded-xl bg-canvas">
                <Image
                  src={issue.photoDataUrl}
                  alt={`Evidence submitted for ${issue.title}`}
                  width={1000}
                  height={700}
                  unoptimized
                  className="max-h-[420px] w-full object-contain"
                />
              </div>
            </div>
          )}

          <ReportProgress status={issue.status} />

          <div className="mt-8 rounded-xl bg-canvas p-4">
            <p className="text-xs text-muted">Report reference</p>
            <p className="mt-2 break-all font-mono text-sm font-semibold tracking-wider text-ink">
              {issue.reference}
            </p>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-ink p-6 text-white sm:p-7">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">
            Follow the progress
          </p>

          <h2 className="mt-3 text-xl font-semibold">
            Keep track of this report.
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/65">
            Use your report reference to find its current status through
            the tracking page.
          </p>

          <Link
            href="/track"
            className="mt-6 flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-sm font-semibold text-ink transition-colors hover:bg-white/90"
          >
            Track a report
            <ArrowRight size={16} />
          </Link>

          <div className="mt-7 border-t border-white/15 pt-5">
            <p className="text-xs leading-5 text-white/50">
              CivicSignal is currently a frontend prototype. Report
              information is illustrative or stored locally in the
              browser and is not verified by public authorities.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
