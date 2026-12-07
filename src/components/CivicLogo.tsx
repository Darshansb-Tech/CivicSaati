import { ShieldCheck } from 'lucide-react';

interface CivicLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function CivicLogo({ variant = 'dark', size = 'md' }: CivicLogoProps) {
  const iconBoxSizes = {
    sm: 'h-8 w-8 rounded-lg',
    md: 'h-10 w-10 rounded-xl',
    lg: 'h-12 w-12 rounded-2xl',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const textColor = variant === 'light' ? 'text-white' : 'text-navy-900';
  const subTextColor = variant === 'light' ? 'text-slate-300' : 'text-slate-500';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconBoxSizes[size]} bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 ring-1 ring-white/20`}
      >
        <ShieldCheck className={`${iconSizes[size]} text-white`} strokeWidth={2.4} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight ${textSizes[size]} ${textColor}`}>
          Civic<span className="text-emerald-500">Saati</span>
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-widest mt-0.5 ${subTextColor}`}>
          Smart Civic Monitor
        </span>
      </div>
    </div>
  );
}
