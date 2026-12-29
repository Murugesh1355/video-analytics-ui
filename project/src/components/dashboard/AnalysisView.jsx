import { useMemo, useState } from "react";
import { CloseIcon, PlusIcon, SearchIcon, SeverityBadge } from "./DashboardIcons";

function AnalysisView({ analyses, setAnalyses, mappings, models, notify }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "Safety",
    modelName: models[0]?.name || "YOLOv8x-Industrial",
    description: "",
    severityDefault: "medium",
  });

  const categories = useMemo(
    () => ["All", ...new Set(analyses.map((a) => a.category))],
    [analyses]
  );

  const stats = useMemo(() => {
    const active = analyses.filter((a) => a.active).length;
    const totalDetections = analyses.reduce((s, a) => s + a.detectionsToday, 0);
    const avgAccuracy = analyses.length
      ? (
          analyses.reduce((s, a) => s + a.accuracy, 0) / analyses.length
        ).toFixed(1)
      : "0.0";
    return { total: analyses.length, active, totalDetections, avgAccuracy };
  }, [analyses]);

  const filtered = useMemo(() => {
    return analyses.filter((a) => {
      const catOk = categoryFilter === "All" || a.category === categoryFilter;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.modelName.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [analyses, search, categoryFilter]);

  const toggleActive = (id) => {
    setAnalyses((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
    );
    notify(`Toggled analysis rule ${id}`);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const nextNum = String(analyses.length + 1).padStart(2, "0");
    const newItem = {
      id: `ANL_${nextNum}`,
      name: form.name.trim(),
      category: form.category,
      modelName: form.modelName,
      description:
        form.description.trim() ||
        "Custom AI video analytics rule configured for edge deployment.",
      accuracy: 95.0,
      detectionsToday: 0,
      active: true,
      severityDefault: form.severityDefault,
    };
    setAnalyses((prev) => [newItem, ...prev]);
    setForm({
      name: "",
      category: "Safety",
      modelName: models[0]?.name || "YOLOv8x-Industrial",
      description: "",
      severityDefault: "medium",
    });
    setShowCreateModal(false);
    notify(`Created analysis rule: ${newItem.name}`);
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "Analysis Rules", value: stats.total, accent: "text-white", sub: "Configured AI pipelines" },
          { label: "Active Rules", value: stats.active, accent: "text-emerald-400", sub: "Running on edge nodes" },
          { label: "Avg Accuracy", value: `${stats.avgAccuracy}%`, accent: "text-cyan-300", sub: "Validation mAP score" },
          { label: "Detections Today", value: stats.totalDetections.toLocaleString(), accent: "text-sky-400", sub: "Events classified" },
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
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="nv-input-glow flex w-full items-center gap-2.5 rounded-lg border border-slate-700/80 bg-[#0f192b] px-3 py-2 sm:max-w-xs">
            <SearchIcon className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search analysis rules..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0f192b] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  categoryFilter === cat
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="nv-cta-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all"
        >
          <PlusIcon />
          <span>New Analysis</span>
        </button>
      </div>

      {/* Analysis Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const linkedCount = mappings.filter(
            (m) => m.analysisId === item.id && m.active
          ).length;

          return (
            <div
              key={item.id}
              className="flex flex-col rounded-xl border border-slate-800/90 bg-[#0d1627] p-5 transition-colors hover:border-cyan-500/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-cyan-400">
                      {item.id}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">
                    {item.name}
                  </h3>
                </div>

                {/* Toggle */}
                <button
                  type="button"
                  onClick={() => toggleActive(item.id)}
                  aria-label={`Toggle ${item.name}`}
                  className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    item.active ? "bg-emerald-500" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      item.active ? "left-5.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-400">
                {item.description}
              </p>

              {/* Accuracy bar */}
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Model Confidence</span>
                  <span className="font-mono font-semibold text-cyan-300">
                    {item.accuracy}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400"
                    style={{ width: `${item.accuracy}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5 text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="rounded bg-[#09111f] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                    {item.modelName}
                  </span>
                </div>
                <SeverityBadge severity={item.severityDefault} />
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                <span>{linkedCount} active cameras mapped</span>
                <span className="font-mono text-slate-300">
                  {item.detectionsToday.toLocaleString()} hits today
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Analysis Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1627] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <h3 className="text-base font-bold text-white">
                Create Analysis Rule
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Rule Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Loitering Detection"
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    <option value="Safety">Safety</option>
                    <option value="Compliance">Compliance</option>
                    <option value="Security">Security</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Hazard">Hazard</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Default Severity
                  </label>
                  <select
                    value={form.severityDefault}
                    onChange={(e) =>
                      setForm({ ...form, severityDefault: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Assigned AI Model
                </label>
                <select
                  value={form.modelName}
                  onChange={(e) =>
                    setForm({ ...form, modelName: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                >
                  {models.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name} ({m.version})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe what this analytics rule detects..."
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="nv-cta-btn cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                Create Rule
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AnalysisView;
