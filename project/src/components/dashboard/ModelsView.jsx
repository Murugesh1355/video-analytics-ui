import { useMemo, useState } from "react";
import { SearchIcon, StatusBadge } from "./DashboardIcons";

function ModelsView({ models, setModels, notify }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return models.filter((m) => {
      const sOk = statusFilter === "all" || m.status === statusFilter;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.hardware.toLowerCase().includes(q);
      return sOk && qOk;
    });
  }, [models, search, statusFilter]);

  const deployedCount = models.filter((m) => m.status === "deployed").length;
  const updateCount = models.filter(
    (m) => m.status === "update_available"
  ).length;

  const handleAction = (model) => {
    if (model.status === "deployed") {
      setModels((prev) =>
        prev.map((m) => (m.id === model.id ? { ...m, status: "ready" } : m))
      );
      notify(`Paused ${model.name} on edge nodes`);
    } else if (model.status === "update_available") {
      setModels((prev) =>
        prev.map((m) =>
          m.id === model.id
            ? { ...m, status: "deployed", version: "v4.3.0" }
            : m
        )
      );
      notify(`Updated ${model.name} to v4.3.0`);
    } else {
      setModels((prev) =>
        prev.map((m) => (m.id === model.id ? { ...m, status: "deployed" } : m))
      );
      notify(`Deployed ${model.name} to active cameras`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Edge Runtime Summary */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "Total Models", value: models.length, accent: "text-white", sub: "In NexVision registry" },
          { label: "Deployed", value: deployedCount, accent: "text-emerald-400", sub: "Active on edge GPUs" },
          { label: "Updates Available", value: updateCount, accent: "text-amber-400", sub: "Ready to roll out" },
          { label: "Edge GPU Load", value: "64%", accent: "text-cyan-300", sub: "Jetson Orin cluster • 58°C" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-800/90 bg-[#0d1627]/90 p-4"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className={`mt-2 text-2xl font-bold tracking-tight ${kpi.accent}`}>
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="nv-input-glow flex w-full items-center gap-2.5 rounded-lg border border-slate-700/80 bg-[#0f192b] px-3 py-2 sm:max-w-xs">
          <SearchIcon className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AI models..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0f192b] p-1">
          {[
            { key: "all", label: "All" },
            { key: "deployed", label: "Deployed" },
            { key: "ready", label: "Ready" },
            { key: "update_available", label: "Updates" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === tab.key
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Model Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((model) => (
          <div
            key={model.id}
            className="flex flex-col rounded-xl border border-slate-800/90 bg-[#0d1627] p-5 transition-all hover:border-cyan-500/40"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">
                    {model.name}
                  </h3>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                    {model.version}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  {model.category} • {model.sizeMb} MB
                </p>
              </div>
              <StatusBadge status={model.status} />
            </div>

            <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">
              {model.description}
            </p>

            {/* Technical Specs */}
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-slate-800/80 bg-[#09111f] p-3 text-center">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                  Accuracy
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-emerald-400">
                  {model.accuracy}%
                </p>
              </div>
              <div className="border-x border-slate-800">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                  Speed
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-cyan-300">
                  {model.fps} FPS
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">
                  Latency
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-100">
                  {model.latencyMs}ms
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>Target: {model.hardware}</span>
              <span>{model.assignedCameras} cams</span>
            </div>

            <button
              type="button"
              onClick={() => handleAction(model)}
              className={`mt-4 w-full cursor-pointer rounded-lg py-2 text-xs font-semibold transition-all ${
                model.status === "deployed"
                  ? "border border-slate-700 bg-slate-800/70 text-slate-200 hover:border-slate-500"
                  : model.status === "update_available"
                    ? "border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                    : "nv-cta-btn text-white"
              }`}
            >
              {model.status === "deployed"
                ? "Unload Model"
                : model.status === "update_available"
                  ? "Update to v4.3.0"
                  : "Deploy to Edge"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ModelsView;
