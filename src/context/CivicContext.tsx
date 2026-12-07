import React, { useState } from 'react';
import { CURRENT_USER, INITIAL_ISSUES } from '../data/mockData';
import type {
  CitizenProfile,
  CivicIssue,
  IssueCategory,
  IssueStatus,
} from '../types/issue';
import { CivicContext, type NewIssueInput } from './civicContextStore';

const DEPARTMENT_BY_CATEGORY: Record<IssueCategory, string> = {
  Pothole: 'Road Maintenance & Highways',
  Garbage: 'Solid Waste Management',
  Drainage: 'Storm Water Drainage Dept',
  'Water Leakage': 'Water Supply & Sewerage Board',
  Streetlight: 'Electrical & Public Lighting',
  Other: 'Civic Infrastructure & General Works',
};

export function CivicProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<CivicIssue[]>(INITIAL_ISSUES);
  const [user, setUser] = useState<CitizenProfile>(CURRENT_USER);

  const addIssue = (input: NewIssueInput): CivicIssue => {
    const now = new Date();
    const formattedTime = now
      .toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      .replace(',', ' •');

    const nextNum = 419 + issues.length;
    const newIssue: CivicIssue = {
      id: `iss-${Date.now()}`,
      ticketCode: `CS-2026-0${nextNum}`,
      title: input.title,
      description: input.description,
      category: input.category,
      priority: input.priority,
      status: 'Submitted',
      location: input.location,
      ward: input.ward || user.ward,
      photoUrl: input.photoUrl,
      reporterId: user.id,
      reporterName: user.name,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      upvotes: 1,
      hasUpvoted: true,
      assignedDepartment: DEPARTMENT_BY_CATEGORY[input.category],
      estimatedResolution: 'Within 5–7 business days',
      timeline: [
        {
          id: `tl-${Date.now()}`,
          status: 'Submitted',
          title: 'Issue Reported by Citizen',
          description: `Logged under ${input.category} with ${input.priority} priority.`,
          timestamp: formattedTime,
          actor: user.name,
        },
      ],
      comments: [],
    };

    setIssues((prev) => [newIssue, ...prev]);
    setUser((prev) => ({ ...prev, civicScore: prev.civicScore + 25 }));
    return newIssue;
  };

  const toggleUpvote = (issueId: string) => {
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        const nextUpvoted = !issue.hasUpvoted;
        return {
          ...issue,
          hasUpvoted: nextUpvoted,
          upvotes: nextUpvoted ? issue.upvotes + 1 : Math.max(0, issue.upvotes - 1),
        };
      })
    );
  };

  const addComment = (issueId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date()
      .toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      .replace(',', ' •');

    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        return {
          ...issue,
          comments: [
            ...issue.comments,
            {
              id: `cm-${Date.now()}`,
              author: user.name,
              role: `Citizen • ${user.ward.split('—')[0].trim()}`,
              text: trimmed,
              timestamp: now,
            },
          ],
        };
      })
    );
  };

  const updateIssueStatus = (issueId: string, status: IssueStatus) => {
    const now = new Date()
      .toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      .replace(',', ' •');

    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        return {
          ...issue,
          status,
          updatedAt: new Date().toISOString(),
          timeline: [
            ...issue.timeline,
            {
              id: `tl-${Date.now()}`,
              status,
              title: `Status updated to ${status}`,
              description: `Municipal workflow transitioned to ${status}.`,
              timestamp: now,
              actor: issue.assignedDepartment,
            },
          ],
        };
      })
    );
  };

  const updateUserProfile = (updates: Partial<CitizenProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  return (
    <CivicContext.Provider
      value={{
        issues,
        user,
        addIssue,
        toggleUpvote,
        addComment,
        updateIssueStatus,
        updateUserProfile,
      }}
    >
      {children}
    </CivicContext.Provider>
  );
}
