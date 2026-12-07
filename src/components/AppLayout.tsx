import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Compass,
  FileText,
  Home,
  LayoutDashboard,
  Menu,
  PlusCircle,
  User,
  X,
} from 'lucide-react';
import { CivicLogo } from './CivicLogo';
import { useCivic } from '../context/civicContextStore';
import type { CitizenProfile } from '../types/issue';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/report', label: 'Report Issue', icon: PlusCircle },
  { to: '/issues', label: 'Browse Issues', icon: Compass },
  { to: '/my-reports', label: 'My Reports', icon: FileText },
  { to: '/profile', label: 'Profile', icon: User },
];

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Civic Overview Dashboard',
  '/report': 'Report a Community Issue',
  '/issues': 'Browse Community Issues',
  '/my-reports': 'My Submitted Reports',
  '/profile': 'Citizen Profile & Settings',
};

interface SidebarContentProps {
  user: CitizenProfile;
  activeIssuesCount: number;
  onCloseMobile: () => void;
}

function SidebarContent({ user, activeIssuesCount, onCloseMobile }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full bg-navy-900 text-white">
      {/* Brand */}
      <div className="p-6 flex items-center justify-between border-b border-white/10">
        <Link to="/" onClick={onCloseMobile}>
          <CivicLogo variant="light" size="md" />
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Action CTA */}
      <div className="px-4 pt-5 pb-2">
        <Link
          to="/report"
          onClick={onCloseMobile}
          className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" />
          Report New Issue
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Navigation
        </p>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-white/10 text-emerald-400 shadow-sm ring-1 ring-white/10'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4.5 w-4.5" />
              {label}
            </span>
            {to === '/issues' && (
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-500/20 text-emerald-300">
                {activeIssuesCount}
              </span>
            )}
          </NavLink>
        ))}

        <div className="pt-4 mt-4 border-t border-white/10">
          <Link
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-all"
          >
            <Home className="h-4.5 w-4.5" />
            Landing Home
          </Link>
        </div>
      </nav>

      {/* User Profile Card */}
      <div className="p-4 border-t border-white/10">
        <Link
          to="/profile"
          onClick={onCloseMobile}
          className="flex items-center gap-3 p-3 rounded-xl bg-navy-800/80 hover:bg-navy-800 border border-white/5 transition-colors"
        >
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            {user.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-emerald-400 truncate">
              {user.badge} • {user.civicScore} pts
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, issues } = useCivic();
  const location = useLocation();

  const pageTitle =
    PAGE_TITLES[location.pathname] ||
    (location.pathname.startsWith('/issues/') ? 'Issue Tracking Details' : 'CivicSaati');

  const activeIssuesCount = issues.filter((i) => i.status !== 'Resolved').length;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        <SidebarContent
          user={user}
          activeIssuesCount={activeIssuesCount}
          onCloseMobile={() => setMobileOpen(false)}
        />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden shadow-2xl"
            >
              <SidebarContent
                user={user}
                activeIssuesCount={activeIssuesCount}
                onCloseMobile={() => setMobileOpen(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-navy-900 hover:bg-slate-100"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display font-bold text-base sm:text-lg text-navy-900 leading-tight">
                {pageTitle}
              </h1>
              <p className="hidden sm:block text-xs text-slate-500">
                {user.ward} • {user.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/issues"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 text-xs font-semibold text-navy-900 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Civic Feed
            </Link>
            <Link
              to="/my-reports"
              className="relative p-2 rounded-xl text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
              title="My Reports"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
            </Link>
            <Link
              to="/profile"
              className="h-9 w-9 rounded-full bg-navy-900 text-white flex items-center justify-center text-xs font-bold hover:ring-2 hover:ring-emerald-500 transition-all"
              title={user.name}
            >
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
