import type { ReactNode } from 'react';

interface ServiceNoticeProps {
  icon: ReactNode;
  title: string;
  text: string;
  detail?: string;
  tone?: 'error' | 'neutral';
}

/** Full-width message of a service page: offline, or not connected at all. */
export default function ServiceNotice({ icon, title, text, detail, tone = 'neutral' }: ServiceNoticeProps) {
  const color = tone === 'error' ? 'text-red-400' : 'text-slate-300';
  return (
    <div className="glass-card p-6 text-center space-y-2">
      <div className={`flex justify-center ${tone === 'error' ? 'text-red-400' : 'text-slate-500'}`}>{icon}</div>
      <h3 className={`text-lg font-semibold ${color}`}>{title}</h3>
      <p className="text-sm text-slate-400">{text}</p>
      {detail && <p className="text-xs text-slate-500 font-mono">{detail}</p>}
    </div>
  );
}
