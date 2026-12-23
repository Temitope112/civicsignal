
import type { Metadata } from "next";
import { IssueExplorer } from "@/components/features/issue-explorer";

export const metadata: Metadata = {
  title: "Explore community reports",
  description:
    "Discover neighbourhood issues and follow their progress.",
};

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-canvas px-6 pb-20 text-ink sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <IssueExplorer />
      </div>
    </main>
  );
}
