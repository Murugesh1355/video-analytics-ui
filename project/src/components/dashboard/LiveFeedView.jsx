import { useEffect, useMemo, useState } from "react";
import {
  INITIAL_LIVE_EVENTS,
  SIMULATED_LIVE_POOL,
} from "../../data/dashboardDummyData";
import { CloseIcon, SeverityBadge } from "./DashboardIcons";

function LiveFeedView({ cameras, mappings, analyses }) {
  const [events, setEvents] = useState(INITIAL_LIVE_EVENTS);
  const [isStreaming, setIsStreaming] = useState(true);
  const [severityFilter, setSeverityFilter] = useState("all");
  const [gridCols, setGridCols] = useState(2);
  const [focusedCam, setFocusedCam] = useState(null);
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );

  const onlineCameras = useMemo(
    () => cameras.filter((c) => c.status !== "offline"),
    [cameras]
  );

  const analysisById = useMemo(
    () => Object.fromEntries(analyses.map((a) => [a.id, a.name])),
    [analyses]
  );

  // Live clock tick
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulated incoming detection stream (dummy data)
  useEffect(() => {
    if (!isStreaming) return;
    let poolIndex = 0;
    const interval = setInterval(() => {
      const sample = SIMULATED_LIVE_POOL[poolIndex % SIMULATED_LIVE_POOL.length];
      poolIndex += 1;
      const now = new Date().toLocaleTimeString("en-GB", { hour12: false });
      const newEvt = {
        ...sample,
        id: `EVT-${1043 + Math.floor(Math.random() * 890)}`,
        timestamp: now,
      };
      setEvents((prev) => [newEvt, ...prev].slice(0, 18));
    }, 4500);
    return () => clearInterval(interval);
  }, [isStreaming]);

  const filteredEvents = useMemo(() => {
    if (severityFilter === "all") return events;
    return events.filter((e) => e.severity === severityFilter);
  }, [events, severityFilter]);

  return (
    <div className="space-y-5">
      {/* Control Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#0d1627] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            <span
              className={`h-2 w-2 rounded-full ${
                isStreaming ? "nv-live-dot bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {isStreaming ? "Live Inference Active" : "Stream Paused"}
          </span>
          <span className="font-mono text-xs text-slate-400">
            UTC+5:30 • {clock}
          </span>
          <span className="hidden text-xs text-slate-500 sm:inline">
            {onlineCameras.length} active feeds
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-lg border border-slate-800 bg-[#09111f] p-0.5 sm:flex">
            {[2, 3].map((cols) => (
              <button
                key={cols}
                type="button"
                onClick={() => setGridCols(cols)}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  gridCols === cols
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {cols}x Grid
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsStreaming((prev) => !prev)}
            className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isStreaming
                ? "border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                : "border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
            }`}
          >
            {isStreaming ? "Pause Feed" : "Resume Feed"}
          </button>
        </div>
      </div>

      {/* Main Split: Camera Wall + Live Event Stream */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Camera Wall */}
        <div className="xl:col-span-8">
          <div
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              gridCols === 3 ? "2xl:grid-cols-3" : ""
            }`}
          >
            {onlineCameras.slice(0, 6).map((cam) => {
              const rules = mappings
                .filter((m) => m.cameraId === cam.id && m.active)
                .map((m) => analysisById[m.analysisId])
                .filter(Boolean);

              return (
                <button
                  key={cam.id}
                  type="button"
                  onClick={() => setFocusedCam(cam)}
                  className="group relative flex aspect-[16/10] w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950 text-left transition-all hover:border-cyan-500/50"
                >
                  <img
                    src={cam.preview}
                    alt={cam.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle scanline / vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/50" />

                  {/* Top overlay */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          cam.status === "warning"
                            ? "bg-amber-400"
                            : "nv-live-dot bg-rose-500"
                        }`}
                      />
                      REC • {cam.id}
                    </span>
                    <span className="rounded bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
                      {cam.fps} FPS
                    </span>
                  </div>

                  {/* Bottom overlay */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {cam.name}
                        </p>
                        <p className="truncate font-mono text-[10px] text-slate-300">
                          {rules.length > 0 ? rules[0] : "Base Monitoring"}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-300">
                        {clock}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detection Stream */}
        <aside className="flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1627] xl:col-span-4">
          <div className="border-b border-slate-800 px-4 py-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">
                Detection Stream
              </h3>
              <span className="font-mono text-[11px] text-cyan-300">
                {filteredEvents.length} events
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {["all", "critical", "high", "medium", "low"].map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverityFilter(sev)}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    severityFilter === sev
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "bg-slate-800/70 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[540px] flex-1 divide-y divide-slate-800/70 overflow-y-auto">
            {filteredEvents.map((evt, idx) => (
              <div
                key={`${evt.id}-${idx}`}
                className="p-3.5 transition-colors hover:bg-slate-800/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    {evt.cameraId}
                  </span>
                  <div className="flex items-center gap-2">
                    <SeverityBadge severity={evt.severity} />
                    <span className="font-mono text-[10px] text-slate-500">
                      {evt.timestamp}
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-white">
                  {evt.type}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                  {evt.detail}
                </p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                  <span>{evt.cameraName}</span>
                  <span className="font-mono text-emerald-300">
                    {evt.confidence.toFixed(1)}% conf
                  </span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Focus View Modal */}
      {focusedCam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0d1627] shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="nv-live-dot h-2.5 w-2.5 rounded-full bg-rose-500" />
                <div>
                  <span className="font-mono text-xs text-cyan-400">
                    {focusedCam.id} • LIVE FEED
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {focusedCam.name} ({focusedCam.zone})
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFocusedCam(null)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-black">
              <img
                src={focusedCam.preview}
                alt={focusedCam.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-sm">
                <span>
                  {focusedCam.resolution} • {focusedCam.fps} FPS •{" "}
                  {focusedCam.latencyMs} ms
                </span>
                <span className="text-cyan-300">{clock}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LiveFeedView;
