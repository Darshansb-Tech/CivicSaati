
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  MessageSquare,
  ThumbsUp,
  Trash2,
  Construction,
  Droplets,
  Lightbulb,
  AlertCircle,
} from 'lucide-react';

import type { CivicIssue } from '../types/issue';
import { CategoryBadge, PriorityBadge, StatusBadge } from './StatusBadge';
import { useCivic } from '../context/civicContextStore';

interface IssueCardProps {
  issue: CivicIssue;
  index?: number;
}

export function IssueCard({ issue, index = 0 }: IssueCardProps) {
  const { toggleUpvote } = useCivic();
  const [imgError, setImgError] = useState(false);

  const formattedDate = new Date(issue.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const CategoryIcon =
    issue.category === 'Garbage'
      ? Trash2
      : issue.category === 'Pothole'
        ? Construction
        : issue.category === 'Water Leakage' || issue.category === 'Drainage'
          ? Droplets
          : issue.category === 'Streetlight'
            ? Lightbulb
            : AlertCircle;

  const detailsUrl = `/issues/${issue.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-navy-900/5 hover:border-emerald-500/40 transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Thumbnail */}
      <a
        href={detailsUrl}
        className="relative h-44 w-full overflow-hidden bg-navy-900/5 block"
      >
        {issue.photoUrl && !imgError ? (
          <img
            src={issue.photoUrl}
            alt={issue.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-navy-900 via-navy-800 to-emerald-900 flex flex-col items-center justify-center gap-3 p-6">
            <CategoryIcon className="h-12 w-12 text-emerald-300" />
            <span className="text-xs font-medium uppercase tracking-widest text-emerald-300/80 text-center">
              {issue.category} • {issue.ticketCode}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-navy-900/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide">
            {issue.ticketCode}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <PriorityBadge priority={issue.priority} />
        </div>

        <div className="absolute bottom-3 left-3">
          <StatusBadge status={issue.status} />
        </div>
      </a>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <CategoryIcon className="h-4 w-4 text-emerald-600 shrink-0" />
            <CategoryBadge category={issue.category} />
          </div>

          <span className="text-xs text-slate-400 font-medium">
            {formattedDate}
          </span>
        </div>

        <a
          href={detailsUrl}
          className="block group-hover:text-emerald-600 transition-colors"
        >
          <h3 className="font-display font-bold text-base text-navy-900 line-clamp-2 leading-snug mb-2">
            {issue.title}
          </h3>
        </a>

        <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1 leading-relaxed">
          {issue.description}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
          <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span className="truncate">{issue.location}</span>
        </div>

        {/* Footer */}
        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleUpvote(issue.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${issue.hasUpvoted
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              title="Support / Upvote this issue"
            >
              <ThumbsUp
                className={`h-3.5 w-3.5 ${issue.hasUpvoted
                  ? 'fill-emerald-600 text-emerald-600'
                  : ''
                  }`}
              />
              <span>{issue.upvotes}</span>
            </button>

            <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
              <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
              {issue.comments.length}
            </span>
          </div>

          <a
            href={detailsUrl}
            className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-emerald-600 transition-colors"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
