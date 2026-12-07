export type IssueCategory =
  | 'Pothole'
  | 'Garbage'
  | 'Drainage'
  | 'Water Leakage'
  | 'Streetlight'
  | 'Other';

export type IssuePriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type IssueStatus = 'Submitted' | 'Acknowledged' | 'In Progress' | 'Resolved';

export interface TimelineEvent {
  id: string;
  status: IssueStatus;
  title: string;
  description: string;
  timestamp: string;
  actor: string;
}

export interface IssueComment {
  id: string;
  author: string;
  role: string;
  text: string;
  timestamp: string;
}

export interface CivicIssue {
  id: string;
  ticketCode: string;
  title: string;
  description: string;
  category: IssueCategory;
  priority: IssuePriority;
  status: IssueStatus;
  location: string;
  ward: string;
  coordinates?: string;
  photoUrl?: string;
  reporterId: string;
  reporterName: string;
  createdAt: string;
  updatedAt: string;
  upvotes: number;
  hasUpvoted?: boolean;
  assignedDepartment: string;
  estimatedResolution?: string;
  timeline: TimelineEvent[];
  comments: IssueComment[];
}

export interface CitizenProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  ward: string;
  city: string;
  joinedDate: string;
  civicScore: number;
  badge: string;
  notificationsEnabled: boolean;
  emailAlerts: boolean;
}
