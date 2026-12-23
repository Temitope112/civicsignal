import { CommunityOverview } from "@/components/features/community-overview";
import { IssueDiscovery } from "@/components/features/issue-discovery";
import { CommunityDashboard } from "@/components/features/community-dashboard";
export default function Home() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16">
        <CommunityOverview />
        <CommunityDashboard />
        <IssueDiscovery />
      </div>
    </main>
  );
}
