import type { CommunityIssue } from "@/types/issue";

export const communityIssues: CommunityIssue[] = [
  {
    id: "issue-001",
    title: "Large pothole along the main road",
    description:
      "A deep pothole is making it difficult for vehicles to pass safely, especially after rainfall.",
    category: "Roads & drainage",
    location: "Unity Road, Central District",
    reportedAt: "2 hours ago",
    status: "In progress",
    reference: "CIV-2026-001",
    supporters: 18,
  },
  {
    id: "issue-002",
    title: "Streetlights not working",
    description:
      "Several streetlights along this road have stopped working, leaving the area poorly lit at night.",
    category: "Street lighting",
    location: "Oak Avenue, West End",
    reportedAt: "5 hours ago",
    status: "Reported",
    reference: "CIV-2026-002",
    supporters: 12,
  },
  {
    id: "issue-003",
    title: "Waste collection overdue",
    description:
      "Waste has accumulated at the community collection point and needs attention.",
    category: "Waste management",
    location: "Market Street, North District",
    reportedAt: "Yesterday",
    status: "Resolved",
    reference: "CIV-2026-003",
    supporters: 24,
  },
];
