import React from "react";

export function CameraIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

export function AnalysisIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v1a3 3 0 0 1-1 2.24V15a4 4 0 0 1-4 4h-1v1a2 2 0 0 1-4 0v-1H9a4 4 0 0 1-4-4v-1.76A3 3 0 0 1 4 11v-1a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4Z" />
      <circle cx="9.5" cy="11.5" r="1" />
      <circle cx="14.5" cy="11.5" r="1" />
    </svg>
  );
}

export function MappingIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="6" height="6" rx="1.5" />
      <rect x="15" y="4" width="6" height="6" rx="1.5" />
      <rect x="9" y="14" width="6" height="6" rx="1.5" />
      <path d="M9 7h6" />
      <path d="M6 10v3a2 2 0 0 0 2 2h1" />
      <path d="M18 10v3a2 2 0 0 1-2 2h-1" />
    </svg>
  );
}

export function LiveFeedIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
    </svg>
  );
}

export function ReportIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M8 18v-3" />
      <path d="M12 18v-6" />
      <path d="M16 18v-4" />
    </svg>
  );
}

export function ModelsIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  );
}

export function PlusIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function TrashIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

export function CloseIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function StatusBadge({ status }) {
  const map = {
    online: {
      wrap: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
      dot: "bg-emerald-400 nv-live-dot",
      label: "Online",
    },
    warning: {
      wrap: "border-amber-500/35 bg-amber-500/10 text-amber-300",
      dot: "bg-amber-400",
      label: "Degraded",
    },
    offline: {
      wrap: "border-rose-500/35 bg-rose-500/10 text-rose-300",
      dot: "bg-rose-400",
      label: "Offline",
    },
    deployed: {
      wrap: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
      dot: "bg-emerald-400 nv-live-dot",
      label: "Deployed",
    },
    ready: {
      wrap: "border-cyan-500/35 bg-cyan-500/10 text-cyan-300",
      dot: "bg-cyan-400",
      label: "Ready",
    },
    update_available: {
      wrap: "border-amber-500/35 bg-amber-500/10 text-amber-300",
      dot: "bg-amber-400",
      label: "Update Available",
    },
  };
  const cfg = map[status] || map.ready;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${cfg.wrap}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

export function SeverityBadge({ severity }) {
  const map = {
    critical: "border-rose-500/35 bg-rose-500/12 text-rose-300",
    high: "border-amber-500/35 bg-amber-500/12 text-amber-300",
    medium: "border-cyan-500/35 bg-cyan-500/12 text-cyan-300",
    low: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
        map[severity] || map.low
      }`}
    >
      {severity}
    </span>
  );
}
