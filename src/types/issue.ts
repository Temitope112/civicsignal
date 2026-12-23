
export type IssueStatus = "Reported" | "In progress" | "Resolved";

export type IssueCategory =
  | "Roads & drainage"
  | "Street lighting"
  | "Waste management"
  | "Public facilities";

export interface CommunityIssue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  reportedAt: string;
  status: IssueStatus;
  reference: string;
  supporters: number;
  photoDataUrl?: string;
}
