
import type { Metadata } from "next";
import { IssueReportForm } from "@/components/features/issue-report-form";

export const metadata: Metadata = {
  title: "Report an issue",
  description:
    "Report a neighbourhood issue and document the details for tracking.",
};

export default function ReportPage() {
  return (
    <main className="min-h-screen bg-canvas px-6 pb-20 text-ink sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <IssueReportForm />
      </div>
    </main>
  );
}

