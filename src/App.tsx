
import { useEffect, useState, lazy, Suspense } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom'

import {
  ShieldCheck,
  MapPin,
  ArrowRight,
  Shield
} from 'lucide-react'

import { getReports } from './utils/reportStorage'
import type { Report } from './utils/reportStorage'

// Lazy-loaded pages
const ReportIssue = lazy(() => import('./ReportIssue'))
const Issues = lazy(() => import('./Issues'))
const IssueDetails = lazy(() => import('./components/IssueDetails'))
const Admin = lazy(() => import('./Admin'))

function Home() {
  const [reports, setReports] = useState<Report[]>([])
  const location = useLocation()

  useEffect(() => {
    setReports(getReports())
  }, [location.pathname])

  const total = reports.length

  const pending = reports.filter(
    report => report.status === 'Pending'
  ).length

  const inProgress = reports.filter(
    report => report.status === 'In Progress'
  ).length

  const resolved = reports.filter(
    report => report.status === 'Resolved'
  ).length

  const resolutionRate = total
    ? Math.round((resolved / total) * 100)
    : 0

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="flex flex-wrap items-center justify-between gap-5 px-8 py-6">
        <h1 className="text-2xl font-bold text-emerald-400">
          CivicSaati
        </h1>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/" className="hover:text-emerald-400">
            Home
          </Link>

          <Link to="/issues" className="hover:text-emerald-400">
            Issues
          </Link>

          <Link to="/report" className="hover:text-emerald-400">
            Report Issue
          </Link>

          <Link
            to="/admin"
            className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-emerald-400 transition hover:bg-emerald-500/20"
          >
            <Shield size={18} />
            Admin
          </Link>
        </div>
      </nav>

      <main className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-20 md:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-emerald-300">
            <ShieldCheck size={18} />
            Smart Community Platform
          </div>

          <h2 className="text-5xl font-bold leading-tight md:text-7xl">
            Your Community.
            <span className="block text-emerald-400">
              Your Voice.
            </span>
            Your Saathi.
          </h2>

          <p className="mt-6 max-w-lg text-lg text-slate-400">
            Report local issues, track their progress, and work together
            to build a better community.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/report"
              className="flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-4 font-semibold text-slate-950 hover:bg-emerald-300"
            >
              Report an Issue
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/issues"
              className="rounded-xl border border-slate-700 px-6 py-4 hover:bg-slate-800"
            >
              Explore Issues
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              Community Overview
            </h3>

            <MapPin className="text-emerald-400" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-800 p-6">
              <p className="text-sm text-slate-400">
                Reported Issues
              </p>

              <p className="mt-3 text-4xl font-bold">
                {total}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-6">
              <p className="text-sm text-slate-400">
                Resolved
              </p>

              <p className="mt-3 text-4xl font-bold text-emerald-400">
                {resolved}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-6">
              <p className="text-sm text-slate-400">
                Pending
              </p>

              <p className="mt-3 text-4xl font-bold text-amber-400">
                {pending}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-6">
              <p className="text-sm text-slate-400">
                In Progress
              </p>

              <p className="mt-3 text-4xl font-bold text-blue-400">
                {inProgress}
              </p>
            </div>

            <div className="col-span-2 rounded-2xl bg-emerald-500/10 p-6">
              <p className="text-emerald-300">
                Community Progress
              </p>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                  style={{
                    width: `${resolutionRate}%`
                  }}
                />
              </div>

              <p className="mt-3 text-sm text-slate-400">
                {resolutionRate}% of reported issues resolved
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function LoadingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-400/20 border-t-emerald-400" />

        <p className="text-lg font-semibold">
          Loading CivicSaati...
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Please wait
        </p>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/issues/:id" element={<IssueDetails />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
