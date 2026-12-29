import React from "react";

function NexVisionLogo({
  subtitle = "Edge AI Video Intelligence Platform",
  compact = false,
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex shrink-0 items-center justify-center ${
          compact ? "h-9 w-9" : "h-12 w-12"
        }`}
      >
        <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-lg" />
        <svg
          viewBox="0 0 64 64"
          className="relative h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="nvHexGrad"
              x1="0"
              y1="0"
              x2="64"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <path
            d="M32 6L54 19V45L32 58L10 45V19L32 6Z"
            stroke="url(#nvHexGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <path
            d="M32 16L45.5 23.8V40.2L32 48L18.5 40.2V23.8L32 16Z"
            fill="rgba(14, 165, 233, 0.14)"
            stroke="url(#nvHexGrad)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M32 6V16M54 19L45.5 23.8M54 45L45.5 40.2M32 58V48M10 45L18.5 40.2M10 19L18.5 23.8"
            stroke="url(#nvHexGrad)"
            strokeWidth="1.6"
            opacity="0.65"
          />
          <circle
            cx="32"
            cy="32"
            r="5.5"
            fill="#07121e"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <circle cx="32" cy="32" r="2" fill="#34d399" />
          <circle cx="32" cy="6" r="2.8" fill="#38bdf8" />
          <circle cx="54" cy="19" r="2.8" fill="#22d3ee" />
          <circle cx="54" cy="45" r="2.8" fill="#34d399" />
          <circle cx="32" cy="58" r="2.8" fill="#10b981" />
          <circle cx="10" cy="45" r="2.8" fill="#0ea5e9" />
          <circle cx="10" cy="19" r="2.8" fill="#38bdf8" />
        </svg>
      </div>

      <div className="min-w-0">
        <div
          className={`truncate font-bold leading-tight tracking-tight text-white ${
            compact ? "text-[17px]" : "text-[22px]"
          }`}
        >
          NexVision AI
        </div>
        {subtitle && (
          <div
            className={`mt-0.5 truncate font-medium uppercase text-slate-400 ${
              compact
                ? "text-[9px] tracking-[0.16em]"
                : "text-[10px] tracking-[0.2em]"
            }`}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

export default NexVisionLogo;
