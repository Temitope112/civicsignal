
import { Suspense } from "react";

import { IssueDetail } from "@/components/features/issue-detail";

interface IssueDetailPageProps {
  params: Promise<{
    reference: string;
  }>;
}

async function IssueDetailContent({
  params,
}: IssueDetailPageProps) {
  const { reference } = await params;

  return <IssueDetail reference={reference} />;
}

export default function IssueDetailPage({
  params,
}: IssueDetailPageProps) {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-muted">
              Loading report details...
            </div>
          }
        >
          <IssueDetailContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}
