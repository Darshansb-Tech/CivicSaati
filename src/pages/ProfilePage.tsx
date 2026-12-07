import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Bell, CheckCircle2, Mail, MapPin, Phone, Save, ShieldCheck } from 'lucide-react';
import { useCivic } from '../context/civicContextStore';

export function ProfilePage() {
  const { user, issues, updateUserProfile } = useCivic();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [ward, setWard] = useState(user.ward);
  const [city, setCity] = useState(user.city);
  const [notificationsEnabled, setNotificationsEnabled] = useState(user.notificationsEnabled);
  const [emailAlerts, setEmailAlerts] = useState(user.emailAlerts);
  const [saved, setSaved] = useState(false);

  const myReportsCount = issues.filter((i) => i.reporterId === user.id).length;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
      ward,
      city,
      notificationsEnabled,
      emailAlerts,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-navy-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-2xl font-display font-extrabold text-white shadow-xl">
            {user.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold">{user.name}</h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
                <Award className="h-3.5 w-3.5" />
                {user.badge}
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-1 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-400" />
              {user.ward}, {user.city}
            </p>
            <p className="text-xs text-slate-400 mt-1">Member since {user.joinedDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-white/10 rounded-2xl px-5 py-3.5 border border-white/10">
          <div>
            <p className="text-xs text-slate-300">Civic Score</p>
            <p className="font-display text-2xl font-extrabold text-emerald-400">
              {user.civicScore}
            </p>
          </div>
          <div className="h-8 w-px bg-white/15" />
          <div>
            <p className="text-xs text-slate-300">Reports</p>
            <p className="font-display text-2xl font-extrabold text-white">{myReportsCount}</p>
          </div>
        </div>
      </motion.div>

      {/* Edit Form */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-navy-900">
              Account & Ward Information
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Keep your contact and ward details updated for accurate municipal routing.
            </p>
          </div>
          {saved && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              Profile Saved
            </span>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-2">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-navy-900 mb-2">Primary Ward</label>
            <input
              type="text"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
            />
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h4 className="font-display font-bold text-sm text-navy-900 flex items-center gap-2">
            <Bell className="h-4 w-4 text-emerald-600" />
            Notification Preferences
          </h4>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-navy-900">Real-time Status Updates</p>
              <p className="text-xs text-slate-500">
                Get notified when a ward engineer updates your reported ticket.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="h-4.5 w-4.5 accent-emerald-600 rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-navy-900">Weekly Ward Digest Emails</p>
              <p className="text-xs text-slate-500">
                Summary of resolved issues and community activity in {ward}.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="h-4.5 w-4.5 accent-emerald-600 rounded"
            />
          </label>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Verified Citizen Account
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-md cursor-pointer transition-all"
          >
            <Save className="h-4 w-4 text-emerald-400" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
