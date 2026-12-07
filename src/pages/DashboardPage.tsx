import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePlus2,
  Flame,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { useCivic } from '../context/civicContextStore';
import { IssueCard } from '../components/IssueCard';
import type { IssueCategory } from '../types/issue';

const CATEGORIES: IssueCategory[] = [
  'Pothole',
  'Garbage',
  'Drainage',
  'Water Leakage',
  'Streetlight',
  'Other',
];

export function DashboardPage() {
  const { issues, user } = useCivic();

  const totalCount = issues.length;
  const resolvedCount = issues.filter((i) => i.status === 'Resolved').length;
  const inProgressCount = issues.filter(
    (i) => i.status === 'In Progress' || i.status === 'Acknowledged'
  ).length;
  const criticalCount = issues.filter(
    (i) => i.priority === 'Critical' && i.status !== 'Resolved'
  ).length;

  const resolutionRate = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;

  const stats = [
    {
      label: 'Total Reported Issues',
      value: totalCount,
      sub: 'Across 4 active wards',
      icon: AlertCircle,
      accent: 'bg-navy-900 text-white',
      badge: '+2 this week',
    },
    {
      label: 'Active / In Progress',
      value: inProgressCount,
      sub: 'Assigned to field crews',
      icon: Wrench,
      accent: 'bg-amber-50 text-amber-600',
      badge: 'Live tracking',
    },
    {
      label: 'Resolved Issues',
      value: resolvedCount,
      sub: `${resolutionRate}% completion rate`,
      icon: CheckCircle2,
      accent: 'bg-emerald-50 text-emerald-600',
      badge: 'Verified',
    },
    {
      label: 'Critical Priority',
      value: criticalCount,
      sub: 'Immediate attention needed',
      icon: Flame,
      accent: 'bg-rose-50 text-rose-600',
      badge: 'SLA < 48h',
    },
  ];

  const categoryCounts = CATEGORIES.map((cat) => ({
    category: cat,
    count: issues.filter((i) => i.category === cat).length,
  }));

  const recentIssues = [...issues].slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white p-6 sm:p-8 shadow-lg"
      >
        <div className="absolute right-0 top-0 h-64 w-64 bg-emerald-500/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2">
              <TrendingUp className="h-3.5 w-3.5" />
              Welcome back, {user.name.split(' ')[0]}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Neighborhood Civic Pulse
            </h2>
            <p className="text-sm text-slate-300 mt-1.5 max-w-xl">
              Monitor real-time issue resolutions in {user.ward} or submit a new community report in
              under 60 seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/report"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all"
            >
              <FilePlus2 className="h-4 w-4" />
              Report Issue
            </Link>
            <Link
              to="/issues"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-all"
            >
              Browse All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.accent}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                {stat.badge}
              </span>
            </div>
            <p className="font-display text-3xl font-extrabold text-navy-900">{stat.value}</p>
            <p className="text-sm font-semibold text-slate-700 mt-1">{stat.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Category Breakdown + Quick Summary */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-lg text-navy-900">
                Issues by Category
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Distribution of reported civic problems across departments
              </p>
            </div>
            <Link
              to="/issues"
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
            >
              Filter Feed <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {categoryCounts.map((item) => {
              const pct = totalCount > 0 ? Math.round((item.count / totalCount) * 100) : 0;
              return (
                <div key={item.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-navy-900">{item.category}</span>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.count} {item.count === 1 ? 'issue' : 'issues'} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(pct, item.count > 0 ? 8 : 0)}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-navy-800 to-emerald-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Citizen Standing Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-navy-900">Your Civic Impact</h3>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                {user.badge}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-4">
              <p className="text-xs text-slate-500 font-medium">Civic Contribution Score</p>
              <p className="font-display text-3xl font-extrabold text-navy-900 mt-1">
                {user.civicScore} <span className="text-sm font-semibold text-emerald-600">pts</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                +25 pts earned for every verified issue report
              </p>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  Avg. Ward Response
                </span>
                <span className="font-semibold text-navy-900">18 hrs</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Your Reports
                </span>
                <span className="font-semibold text-navy-900">
                  {issues.filter((i) => i.reporterId === user.id).length} submitted
                </span>
              </div>
            </div>
          </div>

          <Link
            to="/my-reports"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-navy-900 font-semibold text-sm transition-colors"
          >
            View My Reports
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Recent Issues */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display font-bold text-xl text-navy-900">Recent Community Reports</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest issues logged by citizens across your city
            </p>
          </div>
          <Link
            to="/issues"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          >
            View All Issues
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recentIssues.map((issue, idx) => (
            <IssueCard key={issue.id} issue={issue} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
