import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Construction,
  Droplets,
  HelpCircle,
  Lightbulb,
  MapPin,
  Navigation,
  Send,
  Trash2,
  Upload,
  Waves,
  X,
} from 'lucide-react';
import { useCivic } from '../context/civicContextStore';
import type { IssueCategory, IssuePriority } from '../types/issue';

const CATEGORY_OPTIONS: { value: IssueCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: 'Pothole', label: 'Pothole', icon: Construction },
  { value: 'Garbage', label: 'Garbage', icon: Trash2 },
  { value: 'Drainage', label: 'Drainage', icon: Waves },
  { value: 'Water Leakage', label: 'Water Leakage', icon: Droplets },
  { value: 'Streetlight', label: 'Streetlight', icon: Lightbulb },
  { value: 'Other', label: 'Other', icon: HelpCircle },
];

const PRIORITY_OPTIONS: { value: IssuePriority; desc: string; activeClass: string }[] = [
  { value: 'Low', desc: 'Minor inconvenience', activeClass: 'border-slate-500 bg-slate-50 text-slate-800' },
  { value: 'Medium', desc: 'Needs attention soon', activeClass: 'border-blue-500 bg-blue-50 text-blue-800' },
  { value: 'High', desc: 'Safety / hygiene risk', activeClass: 'border-orange-500 bg-orange-50 text-orange-800' },
  { value: 'Critical', desc: 'Urgent hazard', activeClass: 'border-rose-500 bg-rose-50 text-rose-800' },
];

const WARDS = [
  'Ward 14 — Indiranagar East',
  'Ward 18 — Koramangala',
  'Ward 09 — Ulsoor',
  'Ward 22 — HSR Layout',
  'Ward 05 — Malleshwaram',
];

export function ReportIssuePage() {
  const { addIssue, user } = useCivic();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<IssueCategory>('Pothole');
  const [priority, setPriority] = useState<IssuePriority>('High');
  const [location, setLocation] = useState('');
  const [ward, setWard] = useState(user.ward);
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [photoName, setPhotoName] = useState<string>('');
  const [error, setError] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
    setPhotoName(file.name);
  };

  const handleDetectLocation = () => {
    setLocation('100 Feet Road, Near Metro Station Gate B, Indiranagar');
    setWard('Ward 14 — Indiranagar East');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim()) {
      setError('Please fill in the issue title, description, and location.');
      return;
    }

    setError('');
    const created = addIssue({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      location: location.trim(),
      ward,
      photoUrl: photoPreview,
    });

    setSubmittedTicket(created.ticketCode);
    setTimeout(() => {
      navigate(`/issues/${created.id}`);
    }, 1100);
  };

  if (submittedTicket) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto my-12 bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-4"
      >
        <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="font-display text-2xl font-bold text-navy-900">
          Report Submitted Successfully!
        </h2>
        <p className="text-sm text-slate-600">
          Ticket <span className="font-mono font-bold text-navy-900">{submittedTicket}</span> has been
          logged and routed to the municipal department. You earned{' '}
          <span className="font-semibold text-emerald-600">+25 Civic Points</span>.
        </p>
        <p className="text-xs text-slate-400">Redirecting to issue timeline...</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
      >
        <div className="bg-navy-900 text-white px-6 sm:px-8 py-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Submit a New Civic Issue
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Provide clear details and a photo so municipal crews can resolve it faster.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-7">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-3">
              Issue Category <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CATEGORY_OPTIONS.map(({ value, label, icon: Icon }) => {
                const active = category === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCategory(value)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-500 bg-emerald-50/70 text-navy-900 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 ${active ? 'text-emerald-600' : 'text-slate-400'}`} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="issue-title" className="block text-sm font-semibold text-navy-900 mb-2">
              Issue Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="issue-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Broken streetlight near Oakwood Park entrance"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm text-navy-900 placeholder:text-slate-400 transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="issue-desc" className="block text-sm font-semibold text-navy-900 mb-2">
              Detailed Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="issue-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem, how long it has persisted, and any safety hazards..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm text-navy-900 placeholder:text-slate-400 transition-all resize-y"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-3">
              Priority Level
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRIORITY_OPTIONS.map((opt) => {
                const active = priority === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPriority(opt.value)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? `${opt.activeClass} ring-2 ring-offset-1 ring-emerald-500/20`
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <p className="text-sm font-bold">{opt.value}</p>
                    <p className="text-[11px] opacity-80 mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location & Ward */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="issue-location" className="block text-sm font-semibold text-navy-900 mb-2">
                Street Address / Landmark <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  id="issue-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street name, cross road, or landmark"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm text-navy-900"
                />
              </div>
              <button
                type="button"
                onClick={handleDetectLocation}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
              >
                <Navigation className="h-3.5 w-3.5" />
                Auto-fill sample GPS location
              </button>
            </div>

            <div>
              <label htmlFor="issue-ward" className="block text-sm font-semibold text-navy-900 mb-2">
                Municipal Ward
              </label>
              <select
                id="issue-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm text-navy-900 bg-white"
              >
                {WARDS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-semibold text-navy-900 mb-2">
              Photo Evidence (Optional)
            </label>
            {photoPreview ? (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={photoPreview}
                  alt="Uploaded issue preview"
                  className="w-full h-56 object-cover"
                />
                <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600 truncate flex items-center gap-2">
                    <Camera className="h-4 w-4 text-emerald-600" />
                    {photoName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoPreview(undefined);
                      setPhotoName('');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-8 bg-slate-50/60 hover:bg-emerald-50/30 transition-all cursor-pointer">
                <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 mb-3">
                  <Upload className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-navy-900">
                  Click to upload a photo
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  PNG, JPG or WEBP up to 10MB
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Submit Civic Report
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
