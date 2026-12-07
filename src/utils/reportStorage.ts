
export type StatusUpdate = {
    status: string
    timestamp: string
    note?: string
}

export type Report = {
    id: string
    title: string
    description: string
    category: string
    priority: string
    location: string
    status: string
    createdAt: string
    image?: string | null
    latitude?: number | null
    longitude?: number | null

    // New features
    upvotes?: number
    timeline?: StatusUpdate[]
}

const STORAGE_KEY = 'reports'

function generateReportId(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID()
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function getReports(): Report[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)

        if (!saved) return []

        const reports: Partial<Report>[] = JSON.parse(saved)

        const updatedReports = reports.map(report => {
            const id = report.id || generateReportId()

            return {
                ...report,
                id,
                upvotes: report.upvotes ?? 0,
                timeline: report.timeline ?? [
                    {
                        status: report.status || 'Submitted',
                        timestamp: report.createdAt || new Date().toISOString(),
                        note: 'Issue reported',
                    },
                ],
            } as Report
        })

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports))

        return updatedReports
    } catch (error) {
        console.error('Unable to load reports:', error)
        return []
    }
}

export function saveReports(reports: Report[]): boolean {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
        return true
    } catch (error) {
        console.error('Unable to save reports:', error)
        return false
    }
}

export function createReport(report: Omit<Report, 'id'>): Report {
    return {
        ...report,
        id: generateReportId(),
        upvotes: report.upvotes ?? 0,
        timeline: report.timeline ?? [
            {
                status: report.status || 'Submitted',
                timestamp: report.createdAt || new Date().toISOString(),
                note: 'Issue reported',
            },
        ],
    }
}
