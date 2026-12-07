
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    ShieldCheck,
    ClipboardList,
    Clock,
    CheckCircle2,
    AlertTriangle,
    Search,
    Trash2,
    MapPin,
    ArrowUpRight,
    ArrowLeft,
    Activity,
    TrendingUp,
    Filter,
    Eye,
    BarChart3,
    Download,
} from 'lucide-react'

import { getReports, saveReports } from './utils/reportStorage'
import type { Report } from './utils/reportStorage'

function Admin() {
    const [reports, setReports] = useState<Report[]>([])
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [categoryFilter, setCategoryFilter] = useState('All')

    useEffect(() => {
        setReports(getReports())
    }, [])

    const persistReports = (updatedReports: Report[]) => {
        const saved = saveReports(updatedReports)

        if (saved) {
            setReports(updatedReports)
        } else {
            alert('Unable to save changes. Browser storage may be full.')
        }
    }

    // Export reports as CSV
    const exportReports = () => {
        if (reports.length === 0) {
            alert('There are no reports to export.')
            return
        }

        const headers = [
            'ID',
            'Title',
            'Description',
            'Category',
            'Priority',
            'Location',
            'Status',
            'Created At',
            'Latitude',
            'Longitude',
            'Upvotes',
        ]

        const escapeCSV = (value: unknown) => {
            const text = String(value ?? '')
            return `"${text.replace(/"/g, '""')}"`
        }

        const rows = reports.map(report => [
            report.id,
            report.title,
            report.description,
            report.category,
            report.priority,
            report.location,
            report.status,
            report.createdAt,
            report.latitude ?? '',
            report.longitude ?? '',
            report.upvotes ?? 0,
        ])

        const csvContent = [
            headers.map(escapeCSV).join(','),
            ...rows.map(row => row.map(escapeCSV).join(',')),
        ].join('\r\n')

        // BOM helps Excel display UTF-8 characters correctly.
        const blob = new Blob(
            ['\uFEFF', csvContent],
            { type: 'text/csv;charset=utf-8;' }
        )

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        const date = new Date().toISOString().slice(0, 10)

        link.href = url
        link.download = `civicsaati-reports-${date}.csv`

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        // Revoke the temporary URL after the download starts.
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    const updateStatus = (id: string, status: string) => {
        const updated = reports.map(report => {
            if (report.id !== id) return report
            if (report.status === status) return report

            const timestamp = new Date().toISOString()

            const existingTimeline = report.timeline ?? [
                {
                    status: report.status || 'Pending',
                    timestamp: report.createdAt || timestamp,
                    note: 'Issue reported',
                },
            ]

            return {
                ...report,
                status,
                timeline: [
                    ...existingTimeline,
                    {
                        status,
                        timestamp,
                        note: `Status updated from ${report.status} to ${status} by admin`,
                    },
                ],
            }
        })

        persistReports(updated)
    }

    const updatePriority = (id: string, priority: string) => {
        const updated = reports.map(report =>
            report.id === id
                ? { ...report, priority }
                : report
        )

        persistReports(updated)
    }

    const deleteReport = (id: string) => {
        const confirmed = window.confirm(
            'Are you sure you want to permanently delete this issue?'
        )

        if (!confirmed) return

        const updated = reports.filter(report => report.id !== id)
        persistReports(updated)
    }

    // Main statistics
    const total = reports.length

    const pending = reports.filter(
        report => report.status === 'Pending'
    ).length

    const progress = reports.filter(
        report => report.status === 'In Progress'
    ).length

    const resolved = reports.filter(
        report => report.status === 'Resolved'
    ).length

    const resolutionRate = total
        ? Math.round((resolved / total) * 100)
        : 0

    // Reports by category
    const categoryStats = useMemo(() => {
        const counts: Record<string, number> = {}

        reports.forEach(report => {
            const category = report.category || 'Other'
            counts[category] = (counts[category] || 0) + 1
        })

        return Object.entries(counts).sort(
            (a, b) => b[1] - a[1]
        )
    }, [reports])

    // Reports by priority
    const priorityStats = useMemo(() => {
        const priorities = ['Urgent', 'High', 'Medium', 'Low']

        return priorities.map(priority => ({
            name: priority,
            count: reports.filter(
                report => report.priority === priority
            ).length,
        }))
    }, [reports])

    // Most reported category
    const topCategory = categoryStats[0]

    // Monthly trends: last six calendar months
    const monthlyStats = useMemo(() => {
        const now = new Date()

        const months = Array.from({ length: 6 }, (_, index) => {
            const date = new Date(
                now.getFullYear(),
                now.getMonth() - (5 - index),
                1
            )

            return {
                year: date.getFullYear(),
                month: date.getMonth(),
                label: date.toLocaleString('en', {
                    month: 'short',
                }),
                count: 0,
            }
        })

        reports.forEach(report => {
            const date = new Date(report.createdAt)

            if (Number.isNaN(date.getTime())) return

            const month = months.find(
                item =>
                    item.year === date.getFullYear() &&
                    item.month === date.getMonth()
            )

            if (month) month.count++
        })

        return months
    }, [reports])

    const maxMonthlyCount = Math.max(
        1,
        ...monthlyStats.map(item => item.count)
    )

    const maxCategoryCount = Math.max(
        1,
        ...categoryStats.map(item => item[1])
    )

    // Search and filters
    const filteredReports = useMemo(() => {
        return reports.filter(report => {
            const searchTerm = search.toLowerCase()

            const matchesSearch =
                (report.title || '').toLowerCase().includes(searchTerm) ||
                (report.location || '').toLowerCase().includes(searchTerm) ||
                (report.category || '').toLowerCase().includes(searchTerm)

            const matchesStatus =
                statusFilter === 'All' ||
                report.status === statusFilter

            const matchesCategory =
                categoryFilter === 'All' ||
                report.category === categoryFilter

            return matchesSearch && matchesStatus && matchesCategory
        })
    }, [reports, search, statusFilter, categoryFilter])

    const categories = Array.from(
        new Set(reports.map(report => report.category || 'Other'))
    )

    const statCards = [
        {
            title: 'Total Reports',
            value: total,
            icon: ClipboardList,
            color: 'text-blue-400',
            bg: 'bg-blue-500/10',
            border: 'border-blue-500/20',
        },
        {
            title: 'Pending',
            value: pending,
            icon: Clock,
            color: 'text-amber-400',
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/20',
        },
        {
            title: 'In Progress',
            value: progress,
            icon: Activity,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20',
        },
        {
            title: 'Resolved',
            value: resolved,
            icon: CheckCircle2,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
        },
    ]

    return (
        <div className="min-h-screen bg-[#070b14] text-white">
            <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <Link
                            to="/"
                            className="mb-5 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
                        >
                            <ArrowLeft size={16} />
                            Back to CivicSaati
                        </Link>

                        <div className="flex items-center gap-3">
                            <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-400">
                                <ShieldCheck size={28} />
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold md:text-4xl">
                                    Admin Dashboard
                                </h1>
                                <p className="mt-1 text-sm text-slate-400">
                                    CivicSaati Control Center
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-sm font-medium text-emerald-300">
                            Dashboard Active
                        </span>
                    </div>
                </div>

                {/* Welcome Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-blue-500/10 p-7 md:p-10"
                >
                    <div className="flex flex-wrap items-center justify-between gap-8">
                        <div>
                            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                                Community Operations
                            </p>

                            <h2 className="text-3xl font-bold md:text-4xl">
                                Make our community
                                <span className="block text-emerald-400">
                                    better every day.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-xl text-slate-400">
                                Monitor reports, track resolution progress,
                                and manage community issues from one place.
                            </p>
                        </div>

                        <Link
                            to="/issues"
                            className="flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-4 font-semibold text-slate-950 transition hover:bg-emerald-300"
                        >
                            Explore Issues
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </motion.div>

                {/* Statistics */}
                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card, index) => {
                        const Icon = card.icon

                        return (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                className={`rounded-2xl border ${card.border} bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:bg-slate-900`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`rounded-xl ${card.bg} p-3 ${card.color}`}>
                                        <Icon size={24} />
                                    </div>
                                    <TrendingUp className="text-slate-600" size={20} />
                                </div>

                                <p className="mt-6 text-sm text-slate-400">
                                    {card.title}
                                </p>

                                <h3 className="mt-2 text-4xl font-bold">
                                    {card.value}
                                </h3>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Progress */}
                <div className="mb-8 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Community Resolution Rate
                                </p>

                                <h2 className="mt-3 text-4xl font-bold text-emerald-400">
                                    {resolutionRate}%
                                </h2>
                            </div>

                            <div className="rounded-2xl bg-emerald-500/10 p-4 text-emerald-400">
                                <CheckCircle2 size={30} />
                            </div>
                        </div>

                        <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${resolutionRate}%` }}
                                transition={{ duration: 1 }}
                                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-300"
                            />
                        </div>

                        <p className="mt-3 text-sm text-slate-500">
                            {resolved} of {total} reported issues resolved
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Issues Requiring Attention
                                </p>

                                <h2 className="mt-3 text-4xl font-bold text-amber-400">
                                    {pending + progress}
                                </h2>
                            </div>

                            <div className="rounded-2xl bg-amber-500/10 p-4 text-amber-400">
                                <AlertTriangle size={30} />
                            </div>
                        </div>

                        <p className="mt-5 text-slate-400">
                            {pending} pending reports and {progress} active issues
                            still need resolution.
                        </p>

                        <div className="mt-5 flex gap-2">
                            <div
                                className="h-2 rounded-full bg-amber-400"
                                style={{
                                    width: `${total ? (pending / total) * 100 : 0}%`,
                                }}
                            />

                            <div
                                className="h-2 rounded-full bg-purple-400"
                                style={{
                                    width: `${total ? (progress / total) * 100 : 0}%`,
                                }}
                            />

                            <div
                                className="h-2 rounded-full bg-emerald-400"
                                style={{
                                    width: `${total ? (resolved / total) * 100 : 0}%`,
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Advanced Analytics */}
                <div className="mb-8">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                            <BarChart3 size={24} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold">
                                Advanced Analytics
                            </h2>
                            <p className="text-sm text-slate-400">
                                Understand community issues through report data.
                            </p>
                        </div>
                    </div>

                    {/* Key Insights */}
                    <div className="mb-6 grid gap-5 sm:grid-cols-2">
                        <div className="rounded-2xl border border-blue-500/20 bg-slate-900/80 p-6">
                            <p className="text-sm text-slate-400">
                                Most Reported Category
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-blue-400">
                                {topCategory ? topCategory[0] : 'No data'}
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                {topCategory
                                    ? `${topCategory[1]} reports in this category`
                                    : 'Reports will appear here.'}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-emerald-500/20 bg-slate-900/80 p-6">
                            <p className="text-sm text-slate-400">
                                Overall Resolution Percentage
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-emerald-400">
                                {resolutionRate}%
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                {resolved} resolved out of {total} reports
                            </p>
                        </div>
                    </div>

                    {/* Category and Priority Charts */}
                    <div className="mb-6 grid gap-6 lg:grid-cols-2">
                        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                            <h3 className="mb-6 text-lg font-bold">
                                Reports by Category
                            </h3>

                            {categoryStats.length === 0 ? (
                                <p className="py-8 text-center text-slate-500">
                                    No category data available.
                                </p>
                            ) : (
                                <div className="space-y-5">
                                    {categoryStats.map(([category, count]) => (
                                        <div key={category}>
                                            <div className="mb-2 flex justify-between text-sm">
                                                <span className="text-slate-300">
                                                    {category}
                                                </span>
                                                <span className="font-semibold text-blue-400">
                                                    {count}
                                                </span>
                                            </div>

                                            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                                                <div
                                                    className="h-full rounded-full bg-blue-500 transition-all"
                                                    style={{
                                                        width: `${(count / maxCategoryCount) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                            <h3 className="mb-6 text-lg font-bold">
                                Reports by Priority
                            </h3>

                            <div className="space-y-5">
                                {priorityStats.map(item => {
                                    const colors: Record<string, string> = {
                                        Urgent: 'bg-red-500',
                                        High: 'bg-orange-500',
                                        Medium: 'bg-amber-400',
                                        Low: 'bg-emerald-500',
                                    }

                                    return (
                                        <div key={item.name}>
                                            <div className="mb-2 flex justify-between text-sm">
                                                <span className="text-slate-300">
                                                    {item.name}
                                                </span>
                                                <span className="font-semibold text-slate-200">
                                                    {item.count}
                                                </span>
                                            </div>

                                            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                                                <div
                                                    className={`h-full rounded-full ${colors[item.name]} transition-all`}
                                                    style={{
                                                        width: `${total ? (item.count / total) * 100 : 0}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Monthly Trends */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                        <h3 className="text-lg font-bold">
                            Monthly Report Trends
                        </h3>

                        <p className="mb-8 mt-1 text-sm text-slate-500">
                            Reports submitted over the last six calendar months.
                        </p>

                        <div className="flex h-52 items-end justify-around gap-3">
                            {monthlyStats.map(item => (
                                <div
                                    key={`${item.year}-${item.month}`}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                >
                                    <span className="text-sm font-semibold text-emerald-400">
                                        {item.count}
                                    </span>

                                    <div className="flex h-36 w-full items-end justify-center">
                                        <div
                                            className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all"
                                            style={{
                                                height: `${(item.count / maxMonthlyCount) * 100}%`,
                                                minHeight: item.count > 0 ? '6px' : '0px',
                                            }}
                                        />
                                    </div>

                                    <span className="text-xs text-slate-400">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Issue Management */}
                <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 md:p-8">
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold">
                                Issue Management
                            </h2>

                            <p className="mt-2 text-sm text-slate-400">
                                Search, review, and update community reports.
                            </p>
                        </div>

                        {/* Report count and CSV export */}
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400">
                                {filteredReports.length} reports
                            </div>

                            <button
                                onClick={exportReports}
                                disabled={reports.length === 0}
                                className="flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Download size={17} />
                                Export CSV
                            </button>
                        </div>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-7 grid gap-4 md:grid-cols-3">
                        <div className="relative">
                            <Search
                                className="absolute left-4 top-4 text-slate-500"
                                size={18}
                            />

                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search title, location..."
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-11 pr-4 outline-none transition focus:border-emerald-400"
                            />
                        </div>

                        <div className="relative">
                            <Filter
                                className="absolute left-4 top-4 text-slate-500"
                                size={18}
                            />

                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-11 pr-4 outline-none focus:border-emerald-400"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>

                        <select
                            value={categoryFilter}
                            onChange={e => setCategoryFilter(e.target.value)}
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3.5 outline-none focus:border-emerald-400"
                        >
                            <option value="All">All Categories</option>

                            {categories.map(category => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Reports */}
                    {filteredReports.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-700 py-16 text-center">
                            <ClipboardList
                                size={45}
                                className="mx-auto mb-5 text-slate-600"
                            />

                            <h3 className="text-xl font-semibold">
                                No reports found
                            </h3>

                            <p className="mt-2 text-slate-400">
                                Try changing your search or filters.
                            </p>

                            {total === 0 && (
                                <Link
                                    to="/report"
                                    className="mt-6 inline-block rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950"
                                >
                                    Create First Report
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {filteredReports.map(report => (
                                <motion.div
                                    key={report.id}
                                    layout
                                    className="rounded-2xl border border-slate-800 bg-[#080d17] p-5 transition hover:border-emerald-500/30 md:p-6"
                                >
                                    <div className="flex flex-col gap-5 md:flex-row">
                                        {report.image && (
                                            <img
                                                src={report.image}
                                                alt={report.title}
                                                className="h-44 w-full rounded-xl border border-slate-800 object-cover md:w-48"
                                            />
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h3 className="text-xl font-bold">
                                                    {report.title}
                                                </h3>

                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${report.status === 'Resolved'
                                                        ? 'bg-emerald-500/10 text-emerald-400'
                                                        : report.status === 'In Progress'
                                                            ? 'bg-purple-500/10 text-purple-400'
                                                            : 'bg-amber-500/10 text-amber-400'
                                                        }`}
                                                >
                                                    {report.status}
                                                </span>
                                            </div>

                                            <p className="mt-3 text-sm text-slate-400">
                                                {report.description}
                                            </p>

                                            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
                                                <span className="flex items-center gap-2">
                                                    <MapPin size={15} />
                                                    {report.location}
                                                </span>

                                                <span>{report.category}</span>
                                            </div>

                                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                                <span className="text-sm text-slate-400">
                                                    Priority
                                                </span>

                                                <select
                                                    value={report.priority}
                                                    onChange={e =>
                                                        updatePriority(
                                                            report.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-400"
                                                >
                                                    <option>Low</option>
                                                    <option>Medium</option>
                                                    <option>High</option>
                                                    <option>Urgent</option>
                                                </select>
                                            </div>

                                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                                <select
                                                    value={report.status}
                                                    onChange={e =>
                                                        updateStatus(
                                                            report.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-emerald-400"
                                                >
                                                    <option value="Pending">
                                                        Pending
                                                    </option>
                                                    <option value="In Progress">
                                                        In Progress
                                                    </option>
                                                    <option value="Resolved">
                                                        Resolved
                                                    </option>
                                                </select>

                                                <div className="flex gap-3">
                                                    <Link
                                                        to={`/issues/${report.id}`}
                                                        className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm transition hover:border-emerald-400 hover:text-emerald-400"
                                                    >
                                                        <Eye size={16} />
                                                        Details
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            deleteReport(report.id)
                                                        }
                                                        className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-red-400 transition hover:bg-red-500/20"
                                                        title="Delete Report"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                <p className="mt-8 text-center text-xs text-slate-600">
                    CivicSaati • Community Management System • Local Prototype
                </p>
            </div>
        </div>
    )
}

export default Admin
