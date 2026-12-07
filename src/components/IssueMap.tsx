
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

type Issue = {
    id: string
    title: string
    description: string
    category: string
    priority: string
    location: string
    latitude: number | null
    longitude: number | null
    status: string
}

function getStatusIcon(status: string) {
    let color = '#64748b'

    if (status === 'Pending') color = '#f59e0b'
    if (status === 'In Progress') color = '#a855f7'
    if (status === 'Resolved') color = '#10b981'

    return L.divIcon({
        className: 'custom-issue-marker',
        html: `
            <div style="
                width: 18px;
                height: 18px;
                background: ${color};
                border: 3px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 6px rgba(0,0,0,0.5);
            "></div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    })
}

function AutoZoom({ issues }: { issues: Issue[] }) {
    const map = useMap()

    useEffect(() => {
        const validIssues = issues.filter(
            issue =>
                issue.latitude !== null &&
                issue.longitude !== null
        )

        if (validIssues.length === 1) {
            map.setView(
                [
                    validIssues[0].latitude!,
                    validIssues[0].longitude!
                ],
                15
            )
        } else if (validIssues.length > 1) {
            const bounds = L.latLngBounds(
                validIssues.map(issue => [
                    issue.latitude!,
                    issue.longitude!
                ])
            )

            map.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 15
            })
        }
    }, [issues, map])

    return null
}

function IssueMap({ issues }: { issues: Issue[] }) {
    const navigate = useNavigate()

    const validIssues = issues.filter(
        issue =>
            issue.latitude !== null &&
            issue.longitude !== null
    )

    return (
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-700">
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                scrollWheelZoom={true}
                style={{ height: '450px', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <AutoZoom issues={validIssues} />

                {validIssues.map(issue => (
                    <Marker
                        key={issue.id}
                        position={[
                            issue.latitude!,
                            issue.longitude!
                        ]}
                        icon={getStatusIcon(issue.status)}
                    >
                        <Popup>
                            <div className="min-w-[180px]">
                                <strong>{issue.title}</strong>

                                <p>Category: {issue.category}</p>
                                <p>Status: {issue.status}</p>
                                <p>Priority: {issue.priority}</p>
                                <p>Location: {issue.location}</p>

                                <button
                                    onClick={() =>
                                        navigate(`/issues/${issue.id}`)
                                    }
                                    className="mt-2 rounded-lg bg-emerald-600 px-3 py-2 text-white"
                                >
                                    View Issue Details
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            <div className="flex flex-wrap gap-4 bg-slate-900 px-4 py-3 text-sm text-white">
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-amber-500" />
                    Pending
                </span>

                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-purple-500" />
                    In Progress
                </span>

                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-emerald-500" />
                    Resolved
                </span>

                <span className="ml-auto text-slate-400">
                    {validIssues.length} GPS issue(s) displayed
                </span>
            </div>
        </div>
    )
}

export default IssueMap
