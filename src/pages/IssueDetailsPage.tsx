import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Send,
  ThumbsUp,
  User as UserIcon,
} from 'lucide-react';
import { useCivic } from '../context/civicContextStore';
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/StatusBadge';
import type { IssueStatus } from '../types/issue';

const STATUS_FLOW: IssueStatus[] = ['Submitted', 'Acknowledged', 'In Progress', 'Resolved'];

export function IssueDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { issues, toggleUpvote, addComment, updateIssueStatus } = useCivic();
  const [commentText, setCommentText] = useState('');
  const [imgError, setImgError] = useState(false);

  const issue = issues.find((i) => i.id === id);

  if (!issue) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-4">
        <h2 className="font-display text-2xl font-bold text-navy-900">Issue Not Found</h2>
        <p className="text-sm text-slate-500">
          The civic issue ticket you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/issues"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Browse Issues
        </Link>
      </div>
    );
  }

  const currentStepIndex = STATUS_FLOW.indexOf(issue.status);
  const nextStatus =
    currentStepIndex < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentStepIndex + 1] : null;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(issue.id, commentText);
    setCommentText('');
  };

  return (
    <div className="space-y-6">
      {/* Top Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/issues"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-navy-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Issues
        </Link>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-lg bg-navy-900 text-white text-xs font-mono font-semibold">
            {issue.ticketCode}
          </span>
          <button
            type="button"
            onClick={() => toggleUpvote(issue.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              issue.hasUpvoted
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-white border border-slate-200 text-navy-900 hover:bg-slate-50'
            }`}
          >
            <ThumbsUp className={`h-4 w-4 ${issue.hasUpvoted ? 'fill-white' : ''}`} />
            Upvote ({issue.upvotes})
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Main Content */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
          >
            {issue.photoUrl && !imgError ? (
              <div className="h-64 sm:h-80 w-full bg-slate-100 overflow-hidden">
                <img
                  src={issue.photoUrl}
                  alt={issue.title}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="h-44 w-full bg-gradient-to-br from-navy-900 to-navy-800 flex items-center justify-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  {issue.category} • No Photo Attached
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={issue.status} />
                <PriorityBadge priority={issue.priority} />
                <CategoryBadge category={issue.category} />
              </div>

              <h2 className="font-display text-2xl font-bold text-navy-900 leading-snug">
                {issue.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {issue.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900">Location</p>
                    <p className="text-slate-600 text-xs mt-0.5">{issue.location}</p>
                    <p className="text-slate-400 text-xs">{issue.ward}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Building2 className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900">Assigned Department</p>
                    <p className="text-slate-600 text-xs mt-0.5">{issue.assignedDepartment}</p>
                    {issue.estimatedResolution && (
                      <p className="text-emerald-600 font-medium text-xs mt-0.5">
                        ETA: {issue.estimatedResolution}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <UserIcon className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900">Reported By</p>
                    <p className="text-slate-600 text-xs mt-0.5">{issue.reporterName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900">Logged On</p>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {new Date(issue.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Comments Section */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-navy-900" />
              <h3 className="font-display font-bold text-lg text-navy-900">
                Community Updates & Comments ({issue.comments.length})
              </h3>
            </div>

            {issue.comments.length > 0 ? (
              <div className="space-y-3.5">
                {issue.comments.map((cm) => (
                  <div
                    key={cm.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-bold text-navy-900">{cm.author}</span>
                        <span className="text-xs text-emerald-600 font-medium ml-2">
                          {cm.role}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">{cm.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-600">{cm.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No comments yet. Share an update or corroborate this issue below.
              </p>
            )}

            <form onSubmit={handleCommentSubmit} className="flex gap-2.5 pt-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment or local update..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Post
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Status Timeline */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-navy-900">
                  Resolution Timeline
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Real-time municipal progress tracker
                </p>
              </div>
              {nextStatus && (
                <button
                  type="button"
                  onClick={() => updateIssueStatus(issue.id, nextStatus)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold transition-colors cursor-pointer"
                  title="Simulate municipal status progression"
                >
                  Advance → {nextStatus}
                </button>
              )}
            </div>

            {/* Step Progress Bar */}
            <div className="grid grid-cols-4 gap-2">
              {STATUS_FLOW.map((step, idx) => {
                const completed = idx <= currentStepIndex;
                return (
                  <div key={step} className="space-y-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        completed ? 'bg-emerald-500' : 'bg-slate-200'
                      }`}
                    />
                    <p
                      className={`text-[11px] font-semibold truncate ${
                        completed ? 'text-navy-900' : 'text-slate-400'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Vertical Timeline Events */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {issue.timeline.map((event, idx) => {
                const isLatest = idx === issue.timeline.length - 1;
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-6 top-0.5 h-6 w-6 rounded-full flex items-center justify-center ring-4 ring-white ${
                        isLatest
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                          : 'bg-navy-900 text-emerald-400'
                      }`}
                    >
                      {event.status === 'Resolved' ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                    </span>

                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          {event.status}
                        </span>
                        <span className="text-[11px] text-slate-400">{event.timestamp}</span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-navy-900">
                        {event.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {event.description}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 mt-2">
                        By: {event.actor}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
