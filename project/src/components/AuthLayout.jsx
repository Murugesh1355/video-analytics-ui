import React from "react";
import cctvGrid from "../assets/cctv-grid.jpg";
import NexVisionLogo from "./NexVisionLogo";

function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#080f1d] text-slate-100 lg:flex-row">
      {/* LEFT PANEL: Branding + CCTV Grid Wall */}
      <section className="relative hidden w-full flex-col justify-between overflow-hidden border-b border-slate-800/80 bg-[#060d18] lg:flex lg:w-1/2 lg:border-r lg:border-b-0">
        {/* Subtle technical grid */}
        <div className="nv-grid-bg pointer-events-none absolute inset-0" />

        {/* Ambient radial teal glow behind camera grid */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[110px]" />

        {/* Concentric radar circles */}
        <svg
          className="pointer-events-none absolute top-1/2 left-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 opacity-40"
          viewBox="0 0 760 760"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="380" cy="380" r="145" stroke="#22d3ee" strokeWidth="1" strokeOpacity="0.22" />
          <circle cx="380" cy="380" r="230" stroke="#22d3ee" strokeWidth="1" strokeOpacity="0.18" />
          <circle cx="380" cy="380" r="315" stroke="#10b981" strokeWidth="1" strokeOpacity="0.13" />
          <circle cx="380" cy="380" r="375" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.08" />
          <line x1="380" y1="0" x2="380" y2="760" stroke="#22d3ee" strokeOpacity="0.06" />
          <line x1="0" y1="380" x2="760" y2="380" stroke="#22d3ee" strokeOpacity="0.06" />
        </svg>

        {/* Top Logo */}
        <div className="relative z-10 px-10 pt-10 xl:px-12 xl:pt-12">
          <NexVisionLogo />
        </div>

        {/* Middle CCTV Feed Wall with Floating Glass Badges */}
        <div className="relative z-10 my-8 w-full px-0">
          <div className="relative mx-auto w-full">
            {/* CCTV Wall Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={cctvGrid}
                alt="NexVision AI retrofitted CCTV surveillance camera grid"
                className="h-full w-full object-cover brightness-[0.9] contrast-[1.06] saturate-[0.88]"
              />
              {/* Soft edge vignette blending into dark navy panel */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(6,13,24,0.72) 0%, rgba(6,13,24,0) 14%, rgba(6,13,24,0) 86%, rgba(6,13,24,0.72) 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,13,24,0.45) 0%, rgba(6,13,24,0) 18%, rgba(6,13,24,0) 82%, rgba(6,13,24,0.55) 100%)",
                }}
              />

              {/* Crisp HTML camera feed labels matching mockup */}
              <span className="pointer-events-none absolute top-[43%] left-[26.8%] rounded bg-slate-950/78 px-2 py-0.5 font-mono text-[8.5px] font-medium tracking-wider text-slate-200 backdrop-blur-sm xl:text-[9.5px]">
                CAM_01 // LOADING DOCK
              </span>
              <span className="pointer-events-none absolute top-[43%] left-[51.5%] rounded bg-slate-950/78 px-2 py-0.5 font-mono text-[8.5px] font-medium tracking-wider text-slate-200 backdrop-blur-sm xl:text-[9.5px]">
                CAM_02 // WAREHOUSE AISLES
              </span>
              <span className="pointer-events-none absolute bottom-[11%] left-[26.8%] rounded bg-slate-950/78 px-2 py-0.5 font-mono text-[8.5px] font-medium tracking-wider text-slate-200 backdrop-blur-sm xl:text-[9.5px]">
                CAM_03 // PERIMETER SECURITY
              </span>
            </div>

            {/* Floating Pill 1: SYSTEM ONLINE */}
            <div className="nv-glass-pill absolute top-[3%] left-[11%] flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
              <span className="nv-live-dot h-2 w-2 rounded-full bg-emerald-400" />
              <span>System Online</span>
            </div>

            {/* Floating Pill 2: 12 ACTIVE CAMERAS */}
            <div className="nv-glass-pill absolute top-[24%] right-[7%] flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-slate-100 uppercase">
              <svg
                className="h-3.5 w-3.5 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
                <rect x="2" y="6" width="14" height="12" rx="2" />
              </svg>
              <span>12 Active Cameras</span>
            </div>

            {/* Floating Pill 3: AI MODEL v4.2 • RUNNING */}
            <div className="nv-glass-pill absolute bottom-[27%] left-[9%] flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-slate-100 uppercase">
              <svg
                className="h-3.5 w-3.5 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
                <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
              </svg>
              <span>AI Model v4.2 • Running</span>
            </div>

            {/* Floating Pill 4: RETROFITTED CCTV NETWORK */}
            <div className="nv-glass-pill absolute bottom-[3%] right-[8%] flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-slate-100 uppercase">
              <svg
                className="h-3.5 w-3.5 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
              </svg>
              <span>Retrofitted CCTV Network</span>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="relative z-10 px-10 pb-10 xl:px-12 xl:pb-12">
          <h2 className="text-sm font-medium text-slate-300">
            Edge AI Video Intelligence System
          </h2>
          <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-slate-500">
            Retrofitting conventional CCTV networks into autonomous industrial
            infrastructure.
          </p>
        </div>
      </section>

      {/* RIGHT PANEL: Form */}
      <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#0b1220] px-6 py-10 sm:px-10 lg:w-1/2">
        {/* Subtle top-right ambient glow */}
        <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-cyan-500/[0.04] blur-[90px]" />

        {/* Mobile/Tablet Logo */}
        <div className="relative z-10 mb-8 lg:hidden">
          <NexVisionLogo />
        </div>

        <div className="relative z-10 w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
