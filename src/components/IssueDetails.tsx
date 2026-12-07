
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    ArrowLeft,
    MapPin,
    ClipboardList,
    Clock,
    CheckCircle,
    AlertTriangle,
    CalendarDays,
    ShieldCheck,
    ArrowUpRight,
    Camera
} from 'lucide-react'

import { getReports } from '../utils/reportStorage'
import type { Report } from '../utils/reportStorage'

function IssueDetails() {
    const { id } = useParams()

    const reports: Report[] = getReports()
    const report = reports.find(item => item.id === id)

    if (!report) {
        return (
            <div className="min-h-screen bg-slate-950 p-10 text-white">
                <h1 className="text-3xl font-bold">
                    Issue Not Found
                </h1>

                <p className="mt-4 text-slate-400">
                    This report may have been deleted or the link may be invalid.
                </p>

                <Link
                    to="/issues"
                    className="mt-6 inline-flex items-center text-emerald-400"
                >
                    <ArrowLeft className="mr-2" />
                    Back to Issues
                </Link>
            </div>
        )
    }

    const timeline = report.timeline?.length
        ? report.timeline
        : [
            {
                status: report.status,
                timestamp: report.createdAt,
                note: 'Issue reported',
            },
        ]

    const statusColor =
        report.status === 'Resolved'
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : report.status === 'In Progress'
                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'

    const priorityColor =
        report.priority === 'High' || report.priority === 'Urgent'
            ? 'bg-red-500/10 text-red-400'
            : report.priority === 'Medium'
                ? 'bg-amber-500/10 text-amber-400'
                : 'bg-emerald-500/10 text-emerald-400'

    return (
        <div className="min-h-screen bg-[#07111f] px-5 py-10 text-white">
            <div className="mx-auto max-w-6xl">

                {/* Navigation */}
                <Link
                    to="/issues"
                    className="inline-flex items-center gap-2 text-slate-400 transition hover:text-emerald-400"
                >
                    <ArrowLeft size={18} />
                    Back to Community Issues
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-10"
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
                            Community Report
                        </span>

                        <span className={`rounded-full border px-4 py-2 text-sm font-semibold ${statusColor}`}>
                            {report.status}
                        </span>
                    </div>

                    <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
                        {report.title}
                    </h1>

                    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                        {report.description}
                    </p>
                </motion.div>

                {/* Main Layout */}
                <div className="mt-12 grid gap-8 lg:grid-cols-3">

                    {/* Left Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6 lg:col-span-2"
                    >

                        {/* Evidence Photo */}
                        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70">
                            <div className="flex items-center gap-3 p-6">
                                <div className="rounded-xl bg-emerald-500/10 p-3">
                                    <Camera className="text-emerald-400" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Issue Evidence
                                    </h2>

                                    <p className="text-sm text-slate-400">
                                        Photo submitted with this community report
                                    </p>
                                </div>
                            </div>

                            {report.image ? (
                                <div className="px-6 pb-6">
                                    <img
                                        src={report.image}
                                        alt={`Evidence photo for ${report.title}`}
                                        className="max-h-[500px] w-full rounded-2xl border border-slate-800 bg-slate-950 object-contain"
                                    />

                                    <p className="mt-3 text-center text-xs text-slate-500">
                                        Community submitted evidence
                                    </p>
                                </div>
                            ) : (
                                <div className="mx-6 mb-6 flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-950/70 p-8 text-center">
                                    <Camera size={42} className="text-slate-600" />

                                    <h3 className="mt-4 font-semibold text-slate-300">
                                        No Evidence Photo
                                    </h3>

                                    <p className="mt-2 max-w-sm text-sm text-slate-500">
                                        No photo was attached when this issue was reported.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Issue Information */}
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-500/10 p-3">
                                    <ClipboardList className="text-emerald-400" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Issue Information
                                    </h2>

                                    <p className="text-sm text-slate-400">
                                        Report details and classification
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 grid gap-5 sm:grid-cols-2">

                                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                                    <p className="text-sm text-slate-400">
                                        Category
                                    </p>

                                    <p className="mt-3 font-semibold">
                                        {report.category}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                                    <p className="text-sm text-slate-400">
                                        Priority Level
                                    </p>

                                    <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${priorityColor}`}>
                                        {report.priority}
                                    </span>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                                    <p className="text-sm text-slate-400">
                                        Reported Location
                                    </p>

                                    <p className="mt-3 flex items-center gap-2 font-semibold">
                                        <MapPin size={16} className="text-emerald-400" />
                                        {report.location}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                                    <p className="text-sm text-slate-400">
                                        Date Reported
                                    </p>

                                    <p className="mt-3 flex items-center gap-2 font-semibold">
                                        <CalendarDays size={16} className="text-emerald-400" />

                                        {report.createdAt
                                            ? new Date(report.createdAt).toLocaleDateString(
                                                'en-IN',
                                                {
                                                    day: '2-digit',
                                                    month: 'long',
                                                    year: 'numeric'
                                                }
                                            )
                                            : 'Recently reported'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Dynamic Status Timeline */}
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-500/10 p-3">
                                    <Clock className="text-emerald-400" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold">
                                        Issue Status Timeline
                                    </h2>

                                    <p className="text-sm text-slate-400">
                                        Track the progress of your community issue
                                    </p>
                                </div>
                            </div>

                            <div className="relative mt-10 space-y-8">
                                {timeline.map((item, index) => (
                                    <div
                                        key={`${item.timestamp}-${index}`}
                                        className="relative flex gap-5"
                                    >
                                        {index !== timeline.length - 1 && (
                                            <div className="absolute left-4 top-10 h-full w-px bg-slate-700" />
                                        )}

                                        <div className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.status === 'Resolved'
                                            ? 'bg-emerald-500/10'
                                            : 'bg-blue-500/10'
                                            }`}>
                                            {item.status === 'Resolved' ? (
                                                <CheckCircle
                                                    size={18}
                                                    className="text-emerald-400"
                                                />
                                            ) : (
                                                <Clock
                                                    size={18}
                                                    className="text-blue-400"
                                                />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1 pb-2">
                                            <h3 className="font-semibold text-white">
                                                {item.status}
                                            </h3>

                                            <p className="mt-2 text-sm text-slate-400">
                                                {item.note || 'Issue status updated'}
                                            </p>

                                            <p className="mt-2 text-xs text-slate-500">
                                                {item.timestamp
                                                    ? new Date(item.timestamp).toLocaleString(
                                                        'en-IN',
                                                        {
                                                            dateStyle: 'medium',
                                                            timeStyle: 'short'
                                                        }
                                                    )
                                                    : 'Date unavailable'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                    >

                        {/* Community Tracking */}
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="text-emerald-400" size={24} />

                                <h2 className="text-lg font-bold">
                                    Community Tracking
                                </h2>
                            </div>

                            <p className="mt-5 leading-7 text-slate-400">
                                Stay informed about the progress of this issue and help your community improve.
                            </p>

                            <div className="mt-6 rounded-2xl bg-slate-950 p-5">
                                <p className="text-sm text-slate-400">
                                    Current Status
                                </p>

                                <p className="mt-3 text-xl font-bold text-emerald-400">
                                    {report.status}
                                </p>
                            </div>

                            <div className="mt-4 rounded-2xl bg-slate-950 p-5">
                                <p className="text-sm text-slate-400">
                                    Community Support
                                </p>

                                <p className="mt-3 text-xl font-bold text-emerald-400">
                                    {report.upvotes ?? 0} supports
                                </p>
                            </div>
                        </div>

                        {/* Priority Alert */}
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7">
                            <div className="flex items-center gap-3">
                                <AlertTriangle className="text-amber-400" size={24} />

                                <h2 className="text-lg font-bold">
                                    Priority Alert
                                </h2>
                            </div>

                            <p className="mt-5 text-slate-400">
                                This issue is marked as

                                <span className={`ml-2 font-semibold ${report.priority === 'High' || report.priority === 'Urgent'
                                    ? 'text-red-400'
                                    : report.priority === 'Medium'
                                        ? 'text-amber-400'
                                        : 'text-emerald-400'
                                    }`}>
                                    {report.priority}
                                </span>

                                priority.
                            </p>
                        </div>

                        {/* Back Button */}
                        <Link
                            to="/issues"
                            className="flex items-center justify-between rounded-2xl bg-emerald-400 p-5 font-bold text-slate-950 transition hover:bg-emerald-300"
                        >
                            Explore More Issues
                            <ArrowUpRight size={20} />
                        </Link>
                    </motion.div>
                </div>

                {/* Footer */}
                <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    CivicSaati • Building Better Communities Together
                </div>
            </div>
        </div>
    )
}

export default IssueDetails
