import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Construction,
  Droplets,
  HelpCircle,
  Lightbulb,
  Trash2,
  Waves,
  Wrench,
} from 'lucide-react';
import type { IssueCategory, IssuePriority, IssueStatus } from '../types/issue';

export function StatusBadge({ status }: { status: IssueStatus }) {
  const styles: Record<IssueStatus, { bg: string; icon: React.ReactNode }> = {
    Submitted: {
      bg: 'bg-slate-100 text-slate-700 ring-slate-200',
      icon: <Clock className="h-3.5 w-3.5 text-slate-500" />,
    },
    Acknowledged: {
      bg: 'bg-sky-50 text-sky-700 ring-sky-200',
      icon: <AlertTriangle className="h-3.5 w-3.5 text-sky-600" />,
    },
    'In Progress': {
      bg: 'bg-amber-50 text-amber-700 ring-amber-200',
      icon: <Wrench className="h-3.5 w-3.5 text-amber-600" />,
    },
    Resolved: {
      bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
      icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    },
  };

  const current = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset ${current.bg}`}
    >
      {current.icon}
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: IssuePriority }) {
  const styles: Record<IssuePriority, string> = {
    Low: 'bg-slate-100 text-slate-600',
    Medium: 'bg-blue-50 text-blue-700',
    High: 'bg-orange-50 text-orange-700',
    Critical: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  };

  const dotColors: Record<IssuePriority, string> = {
    Low: 'bg-slate-400',
    Medium: 'bg-blue-500',
    High: 'bg-orange-500',
    Critical: 'bg-rose-500 animate-pulse',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold ${styles[priority]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[priority]}`} />
      {priority}
    </span>
  );
}

export function CategoryBadge({ category }: { category: IssueCategory }) {
  const icons: Record<IssueCategory, React.ReactNode> = {
    Pothole: <Construction className="h-3.5 w-3.5 text-navy-700" />,
    Garbage: <Trash2 className="h-3.5 w-3.5 text-emerald-600" />,
    Drainage: <Waves className="h-3.5 w-3.5 text-sky-600" />,
    'Water Leakage': <Droplets className="h-3.5 w-3.5 text-blue-600" />,
    Streetlight: <Lightbulb className="h-3.5 w-3.5 text-amber-500" />,
    Other: <HelpCircle className="h-3.5 w-3.5 text-slate-600" />,
  };

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-navy-900">
      {icons[category]}
      {category}
    </span>
  );
}
