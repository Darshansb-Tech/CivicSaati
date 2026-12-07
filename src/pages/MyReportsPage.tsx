import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FileText, PlusCircle, ThumbsUp } from 'lucide-react';
import { useCivic } from '../context/civicContextStore';
import { IssueCard } from '../components/IssueCard';

export function MyReportsPage() {
  const { issues, user } = useCivic();
  const [tab, setTab] = useState<'all' | 'active' | 'resolved'>('all');

  const myIssues = useMemo(
    () => issues.filter((i) => i.reporterId === user.id),
    [issues, user.id]
  );

  const filtered = useMemo(() => {
    if (tab === 'active') return myIssues.filter((i) => i.status !== 'Resolved');
    if (tab === 'resolved') return myIssues.filter((i) => i.status === 'Resolved');
    return myIssues;
  }, [myIssues, tab]);

  const totalUpvotes = myIssues.reduce((sum, i) => sum + i.upvotes, 0);
  const resolvedCount = myIssues.filter((i) => i.status === 'Resolved').length;

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="font-display text-xl font-bold text-navy-900">
            My Submitted Civic Reports
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Track the resolution progress of issues you have flagged in {user.city}.
          </p>
        </div>

        <Link
          to="/report"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-md shadow-emerald-500/20 shrink-0"
        >
          <PlusCircle className="h-4 w-4" />
          New Report
        </Link>
      </div>

      {/* Mini KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-navy-900 text-white flex items-center justify-center">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-navy-900">{myIssues.length}</p>
            <p className="text-xs font-medium text-slate-500">Total Reports Filed</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-navy-900">{resolvedCount}</p>
            <p className="text-xs font-medium text-slate-500">Issues Resolved</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <ThumbsUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-navy-900">{totalUpvotes}</p>
            <p className="text-xs font-medium text-slate-500">Community Upvotes</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { key: 'all', label: `All (${myIssues.length})` },
          {
            key: 'active',
            label: `Active (${myIssues.length - resolvedCount})`,
            icon: Clock,
          },
          { key: 'resolved', label: `Resolved (${resolvedCount})`, icon: CheckCircle2 },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key as 'all' | 'active' | 'resolved')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              tab === item.key
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length > 0 ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((issue, idx) => (
            <IssueCard key={issue.id} issue={issue} index={idx} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-3">
          <p className="font-display text-lg font-bold text-navy-900">
            No reports in this category yet
          </p>
          <p className="text-sm text-slate-500">
            Help improve your ward by reporting a civic issue today.
          </p>
          <Link
            to="/report"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-semibold mt-2"
          >
            <PlusCircle className="h-4 w-4" />
            Report an Issue
          </Link>
        </div>
      )}
    </div>
  );
}
