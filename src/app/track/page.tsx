import type { Metadata } from "next";

import { IssueTracker } from "@/components/features/issue-tracker";

export const metadata: Metadata = {
  title: "Track a report",
  description:
    "Find a community report using its reference number and view its current status.",
};

export default function TrackPage() {
  return (
    <main className="min-h-screen bg-canvas px-6 pb-20 text-ink sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <IssueTracker />
      </div>
    </main>
  );
}

