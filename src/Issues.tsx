
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    Search,
    MapPin,
    ArrowLeft,
    ClipboardList,
    Camera,
    ArrowUpRight,
    LocateFixed,
    Navigation,
    ThumbsUp
} from 'lucide-react'
import { motion } from 'framer-motion'
import IssueMap from './components/IssueMap'
import { getReports, saveReports } from './utils/reportStorage'
import type { Report } from './utils/reportStorage'

const VOTED_KEY = 'civicsaati_upvoted_reports'

function Issues() {
    const [reports, setReports] = useState<Report[]>([])
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('All')
    const [votedIds, setVotedIds] = useState<string[]>([])

    useEffect(() => {
        setReports(getReports())

        try {
            const savedVotes = localStorage.getItem(VOTED_KEY)
            setVotedIds(savedVotes ? JSON.parse(savedVotes) : [])
        } catch {
            setVotedIds([])
        }
    }, [])

    const handleUpvote = (reportId: string) => {
        const alreadyVoted = votedIds.includes(reportId)

        const updatedReports = reports.map(report => {
            if (report.id !== reportId) return report

            const currentVotes = report.upvotes ?? 0

            return {
                ...report,
                upvotes: Math.max(
                    0,
                    currentVotes + (alreadyVoted ? -1 : 1)
                )
            }
        })

        const updatedVotedIds = alreadyVoted
            ? votedIds.filter(id => id !== reportId)
            : [...votedIds, reportId]

        const saved = saveReports(updatedReports)

        if (saved) {
            setReports(updatedReports)
            setVotedIds(updatedVotedIds)
            localStorage.setItem(VOTED_KEY, JSON.stringify(updatedVotedIds))
        }
    }

    const filteredReports = reports.filter(report => {
        const searchText = search.toLowerCase()

        const matchesSearch =
            report.title.toLowerCase().includes(searchText) ||
            report.location.toLowerCase().includes(searchText) ||
            report.category.toLowerCase().includes(searchText)

        const matchesFilter =
            filter === 'All' || report.status === filter

        return matchesSearch && matchesFilter
    })

    return (
        <div className="min-h-screen bg-[#070b14] px-6 py-12 text-white">
            <div className="mx-auto max-w-7xl">

                <Link
                    to="/"
                    className="mb-8 inline-flex items-center gap-2 text-slate-400 transition hover:text-emerald-400"
                >
                    <ArrowLeft size={18} />
                    Home
                </Link>

                <div className="flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                            Community Transparency
                        </div>

                        <h1 className="text-4xl font-bold md:text-5xl">
                            Community{' '}
                            <span className="text-emerald-400">Issues</span>
                        </h1>

                        <p className="mt-4 max-w-xl text-slate-400">
                            Discover local problems, view photo evidence,
                            and track community progress.
                        </p>
                    </div>

                    <Link
                        to="/report"
                        className="flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
                    >
                        Report an Issue
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

                {/* Search and Filter */}
                <div className="mt-10 flex flex-wrap gap-4">
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-emerald-400">
                        <Search className="text-slate-400" />

                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search issues, categories, or locations..."
                            className="w-full bg-transparent p-4 outline-none"
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-4 outline-none focus:border-emerald-400"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>

                {/* Report Count */}
                <div className="mt-6 flex items-center justify-between">
                    <p className="text-sm text-slate-400">
                        Showing {filteredReports.length} community reports
                    </p>

                    <div className="flex items-center gap-2 text-sm text-emerald-400">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Local Data
                    </div>
                </div>

                {/* Community Issue Map */}
                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold text-white">
                        Community Issue Map
                    </h2>

                    <IssueMap
                        issues={filteredReports.map(report => ({
                            ...report,
                            id: report.id,
                            latitude: report.latitude ?? null,
                            longitude: report.longitude ?? null
                        }))}
                    />
                </div>

                {/* Issue Cards */}
                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredReports.map((report, cardIndex) => {
                        const hasVoted = votedIds.includes(report.id)

                        return (
                            <motion.div
                                key={report.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: cardIndex * 0.05 }}
                                className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5"
                            >
                                {/* Photo */}
                                <div className="relative h-56 overflow-hidden bg-slate-950">
                                    {report.image ? (
                                        <img
                                            src={report.image}
                                            alt={report.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-600">
                                            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                                                <Camera size={32} />
                                            </div>
                                            <p className="text-sm">
                                                No photo attached
                                            </p>
                                        </div>
                                    )}

                                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur">
                                        {report.category}
                                    </div>

                                    <div
                                        className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur ${report.status === 'Resolved'
                                            ? 'bg-emerald-500/90 text-white'
                                            : report.status === 'In Progress'
                                                ? 'bg-purple-500/90 text-white'
                                                : 'bg-amber-500/90 text-slate-950'
                                            }`}
                                    >
                                        {report.status}
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6">
                                    <h2 className="line-clamp-2 text-xl font-bold transition group-hover:text-emerald-400">
                                        {report.title}
                                    </h2>

                                    <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-slate-400">
                                        {report.description}
                                    </p>

                                    {/* Address */}
                                    <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
                                        <MapPin
                                            size={16}
                                            className="shrink-0 text-emerald-400"
                                        />
                                        <span className="line-clamp-1">
                                            {report.location}
                                        </span>
                                    </div>

                                    {/* GPS Coordinates */}
                                    {report.latitude != null &&
                                        report.longitude != null ? (
                                        <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                                            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                                                <LocateFixed size={16} />
                                                GPS Location Available
                                            </div>

                                            <div className="mt-2 flex items-start gap-2 text-xs text-slate-400">
                                                <Navigation
                                                    size={14}
                                                    className="mt-0.5 shrink-0"
                                                />
                                                <span>
                                                    Lat: {report.latitude.toFixed(6)}
                                                    <br />
                                                    Lng: {report.longitude.toFixed(6)}
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                                            <LocateFixed size={15} />
                                            GPS coordinates unavailable
                                        </div>
                                    )}

                                    {/* Priority */}
                                    <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
                                        <span
                                            className={`text-sm font-medium ${report.priority === 'Urgent'
                                                ? 'text-red-400'
                                                : report.priority === 'High'
                                                    ? 'text-orange-400'
                                                    : 'text-slate-400'
                                                }`}
                                        >
                                            Priority: {report.priority}
                                        </span>

                                        <span className="text-xs text-slate-500">
                                            {report.upvotes ?? 0} supports
                                        </span>
                                    </div>

                                    {/* Upvote and Details */}
                                    <div className="mt-4 flex gap-3">
                                        <button
                                            onClick={() => handleUpvote(report.id)}
                                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${hasVoted
                                                ? 'border-emerald-400 bg-emerald-400/15 text-emerald-300'
                                                : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-emerald-400 hover:text-emerald-400'
                                                }`}
                                        >
                                            <ThumbsUp size={16} />
                                            {hasVoted ? 'Supported' : 'Support'}
                                            <span>({report.upvotes ?? 0})</span>
                                        </button>

                                        <Link
                                            to={`/issues/${report.id}`}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                                        >
                                            Details
                                            <ArrowUpRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}

                    {/* Empty State */}
                    {filteredReports.length === 0 && (
                        <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
                            <ClipboardList
                                size={45}
                                className="mx-auto text-slate-500"
                            />

                            <h2 className="mt-5 text-xl font-semibold">
                                No issues found
                            </h2>

                            <p className="mt-3 text-slate-400">
                                Try another search or submit a new community report.
                            </p>

                            <Link
                                to="/report"
                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950"
                            >
                                Report an Issue
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Issues


