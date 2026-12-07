import { createContext, useContext } from 'react';
import type {
  CitizenProfile,
  CivicIssue,
  IssueCategory,
  IssuePriority,
  IssueStatus,
} from '../types/issue';

export interface NewIssueInput {
  title: string;
  description: string;
  category: IssueCategory;
  priority: IssuePriority;
  location: string;
  ward: string;
  photoUrl?: string;
}

export interface CivicContextValue {
  issues: CivicIssue[];
  user: CitizenProfile;
  addIssue: (input: NewIssueInput) => CivicIssue;
  toggleUpvote: (issueId: string) => void;
  addComment: (issueId: string, text: string) => void;
  updateIssueStatus: (issueId: string, status: IssueStatus) => void;
  updateUserProfile: (updates: Partial<CitizenProfile>) => void;
}

export const CivicContext = createContext<CivicContextValue | undefined>(undefined);

export function useCivic() {
  const ctx = useContext(CivicContext);
  if (!ctx) {
    throw new Error('useCivic must be used within a CivicProvider');
  }
  return ctx;
}
