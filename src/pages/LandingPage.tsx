import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Construction,
  Droplets,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  Waves,
} from 'lucide-react';
import { CivicLogo } from '../components/CivicLogo';

const CATEGORIES = [
  {
    name: 'Potholes & Roads',
    desc: 'Report damaged asphalt, craters, and unsafe road stretches.',
    icon: Construction,
    color: 'text-amber-600 bg-amber-50',
  },
  {
    name: 'Garbage & Sanitation',
    desc: 'Flag overflowing bins, illegal dumping, and missed pickups.',
    icon: Trash2,
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    name: 'Drainage & Flooding',
    desc: 'Clear clogged storm drains and prevent monsoon waterlogging.',
    icon: Waves,
    color: 'text-sky-600 bg-sky-50',
  },
  {
    name: 'Water Leakage',
    desc: 'Stop clean water wastage from broken municipal pipelines.',
    icon: Droplets,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    name: 'Streetlights',
    desc: 'Illuminate dark streets by reporting faulty LED poles.',
    icon: Lightbulb,
    color: 'text-yellow-600 bg-yellow-50',
  },
  {
    name: 'Verified Resolution',
    desc: 'Track every ticket from submission to field crew sign-off.',
    icon: CheckCircle2,
    color: 'text-navy-800 bg-slate-100',
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <CivicLogo variant="dark" size="md" />
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-navy-900 transition-colors">
              Categories
            </a>
            <a href="#how-it-works" className="hover:text-navy-900 transition-colors">
              How It Works
            </a>
            <Link to="/issues" className="hover:text-navy-900 transition-colors">
              Browse Issues
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/report"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold text-navy-900 hover:bg-slate-100 transition-colors"
            >
              Report Issue
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-md shadow-navy-900/15 transition-all"
            >
              Get Started
              <ArrowRight className="h-4 w-4 text-emerald-400" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white pt-16 pb-24 lg:pt-24 lg:pb-32">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-7"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-xs font-semibold tracking-wide">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Community Civic Issue Reporting & Monitoring
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Report Local Issues.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  Track Real Change.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                CivicSaati connects residents directly with municipal departments to report potholes,
                overflowing garbage, drainage blocks, water leaks, and broken streetlights — with
                transparent, real-time resolution timelines.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-base shadow-xl shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/report"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/15 transition-all"
                >
                  <Camera className="h-4.5 w-4.5 text-emerald-400" />
                  Report an Issue
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">1,240+</p>
                  <p className="text-xs text-slate-400 mt-0.5">Issues Resolved</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-400">94%</p>
                  <p className="text-xs text-slate-400 mt-0.5">On-Time SLA</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">18 Wards</p>
                  <p className="text-xs text-slate-400 mt-0.5">Active Coverage</p>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Mockup Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      Live Ward Ticket
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                    #CS-2026-0418
                  </span>
                </div>

                <div className="bg-navy-900/80 rounded-2xl p-4 border border-white/10 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display font-bold text-white text-base leading-snug">
                      Deep pothole near 12th Main junction
                    </h3>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      In Progress
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    12th Main Road, Indiranagar East
                  </p>
                </div>

                <div className="space-y-3 pl-2">
                  {[
                    { label: 'Reported by Citizen', time: 'Nov 28, 09:15 AM', done: true },
                    { label: 'Verified by Ward Engineer', time: 'Nov 29, 11:40 AM', done: true },
                    { label: 'Asphalt Crew Dispatched', time: 'Dec 02, 02:30 PM', done: true },
                  ].map((step) => (
                    <div key={step.label} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2.5 text-slate-200 font-medium">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        {step.label}
                      </span>
                      <span className="text-slate-400">{step.time}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="h-4 w-4 text-emerald-400" />
                    47 neighbors upvoted
                  </span>
                  <span className="text-emerald-300 font-semibold">ETA: Dec 05</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Built for Every Neighborhood
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
              Comprehensive Civic Issue Coverage
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Categorize, prioritize, and route community problems to the exact municipal department
              responsible for fixing them.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-emerald-500/30 transition-all"
              >
                <div className={`h-11 w-11 rounded-xl ${cat.color} flex items-center justify-center mb-4`}>
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900 mb-1.5">{cat.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Simple 3-Step Workflow
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
              From Report to Resolution
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Snap & Submit',
                desc: 'Upload a photo, select the issue category and priority, and pin the exact street location.',
                icon: Camera,
              },
              {
                step: '02',
                title: 'Department Routing',
                desc: 'CivicSaati routes your ticket to the right ward engineer and notifies neighbors to upvote.',
                icon: ShieldCheck,
              },
              {
                step: '03',
                title: 'Live Timeline Tracking',
                desc: 'Follow every milestone from Acknowledged to In Progress until the issue is verified Resolved.',
                icon: Clock,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative p-7 rounded-2xl bg-slate-50 border border-slate-200/70"
              >
                <span className="font-display text-4xl font-extrabold text-emerald-500/20 absolute top-5 right-6">
                  {item.step}
                </span>
                <div className="h-11 w-11 rounded-xl bg-navy-900 text-emerald-400 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold shadow-lg shadow-navy-900/15 transition-all"
            >
              Open CivicSaati Dashboard
              <ArrowRight className="h-5 w-5 text-emerald-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-navy-950 text-slate-400 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <CivicLogo variant="light" size="sm" />
          <p className="text-xs text-slate-400">
            © 2026 CivicSaati — Smart Community Civic Issue Reporting & Monitoring System.
          </p>
        </div>
      </footer>
    </div>
  );
}
