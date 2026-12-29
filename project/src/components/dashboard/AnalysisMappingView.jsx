import { useMemo, useState } from "react";
import { CloseIcon, PlusIcon, SeverityBadge, TrashIcon } from "./DashboardIcons";

function AnalysisMappingView({
  cameras,
  analyses,
  mappings,
  setMappings,
  notify,
}) {
  const [cameraFilter, setCameraFilter] = useState("ALL");
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({
    cameraId: cameras[0]?.id || "CAM_01",
    analysisId: analyses[0]?.id || "ANL_01",
    threshold: 85,
    severity: "high",
    schedule: "24/7 Continuous",
  });

  const cameraMap = useMemo(
    () => Object.fromEntries(cameras.map((c) => [c.id, c])),
    [cameras]
  );
  const analysisMap = useMemo(
    () => Object.fromEntries(analyses.map((a) => [a.id, a])),
    [analyses]
  );

  const filtered = useMemo(() => {
    return mappings.filter((m) => {
      const camOk = cameraFilter === "ALL" || m.cameraId === cameraFilter;
      const sevOk = severityFilter === "ALL" || m.severity === severityFilter;
      return camOk && sevOk;
    });
  }, [mappings, cameraFilter, severityFilter]);

  const toggleMapping = (id) => {
    setMappings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
    notify(`Updated mapping ${id}`);
  };

  const updateThreshold = (id, value) => {
    setMappings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, threshold: Number(value) } : m))
    );
  };

  const deleteMapping = (id) => {
    setMappings((prev) => prev.filter((m) => m.id !== id));
    notify(`Removed mapping ${id}`);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const exists = mappings.some(
      (m) =>
        m.cameraId === form.cameraId && m.analysisId === form.analysisId
    );
    if (exists) {
      notify("This camera is already mapped to the selected analysis.");
      return;
    }
    const nextNum = String(mappings.length + 1).padStart(2, "0");
    const newItem = {
      id: `MAP_${nextNum}`,
      ...form,
      threshold: Number(form.threshold),
      active: true,
      hitsToday: 0,
    };
    setMappings((prev) => [newItem, ...prev]);
    setShowAddModal(false);
    notify(`Mapped ${newItem.cameraId} → ${newItem.analysisId}`);
  };

  const activeCount = mappings.filter((m) => m.active).length;
  const totalHits = mappings.reduce((s, m) => s + m.hitsToday, 0);

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1627]/90 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Total Mappings
          </p>
          <p className="mt-2 text-2xl font-bold text-white">{mappings.length}</p>
          <p className="mt-1 text-xs text-slate-500">Camera ↔ Analysis links</p>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1627]/90 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Active Pipelines
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-400">
            {activeCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {mappings.length - activeCount} paused
          </p>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1627]/90 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Mapped Hits Today
          </p>
          <p className="mt-2 text-2xl font-bold text-cyan-300">
            {totalHits.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Triggered across rules</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={cameraFilter}
            onChange={(e) => setCameraFilter(e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-[#0f192b] px-3 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400"
          >
            <option value="ALL">All Cameras</option>
            {cameras.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} — {c.name}
              </option>
            ))}
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-[#0f192b] px-3 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400"
          >
            <option value="ALL">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="nv-cta-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all"
        >
          <PlusIcon />
          <span>Map Analysis</span>
        </button>
      </div>

      {/* Mapping Table */}
      <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1627]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-[#09111f] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3.5">Camera</th>
                <th className="px-4 py-3.5">Analysis Rule</th>
                <th className="px-4 py-3.5">Confidence Threshold</th>
                <th className="px-4 py-3.5">Severity</th>
                <th className="px-4 py-3.5">Schedule</th>
                <th className="px-4 py-3.5 text-right">Hits Today</th>
                <th className="px-4 py-3.5 text-center">Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filtered.map((m) => {
                const cam = cameraMap[m.cameraId];
                const anl = analysisMap[m.analysisId];
                return (
                  <tr
                    key={m.id}
                    className="transition-colors hover:bg-slate-800/35"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {cam?.preview && (
                          <img
                            src={cam.preview}
                            alt={cam.name}
                            className="h-9 w-14 rounded object-cover ring-1 ring-slate-700"
                          />
                        )}
                        <div>
                          <div className="font-mono text-xs font-semibold text-cyan-300">
                            {m.cameraId}
                          </div>
                          <div className="text-xs text-slate-300">
                            {cam?.name || "Unknown Camera"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-white">
                        {anl?.name || m.analysisId}
                      </div>
                      <div className="text-xs text-slate-500">
                        {anl?.modelName || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="range"
                          min="50"
                          max="99"
                          value={m.threshold}
                          onChange={(e) => updateThreshold(m.id, e.target.value)}
                          className="w-24 accent-cyan-400"
                        />
                        <span className="w-10 font-mono text-xs font-semibold text-cyan-300">
                          {m.threshold}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <SeverityBadge severity={m.severity} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-300">
                      {m.schedule}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-slate-200">
                      {m.hitsToday.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => toggleMapping(m.id)}
                        className={`relative inline-flex h-5 w-10 cursor-pointer rounded-full transition-colors ${
                          m.active ? "bg-emerald-500" : "bg-slate-700"
                        }`}
                        aria-label={`Toggle mapping ${m.id}`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                            m.active ? "left-5.5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteMapping(m.id)}
                        aria-label={`Delete mapping ${m.id}`}
                        className="cursor-pointer rounded-lg border border-slate-800 p-1.5 text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    No mappings match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Mapping Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1627] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <h3 className="text-base font-bold text-white">
                Map Camera to Analysis
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Camera
                </label>
                <select
                  value={form.cameraId}
                  onChange={(e) =>
                    setForm({ ...form, cameraId: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                >
                  {cameras.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Analysis Rule
                </label>
                <select
                  value={form.analysisId}
                  onChange={(e) =>
                    setForm({ ...form, analysisId: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                >
                  {analyses.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.modelName})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Alert Severity
                  </label>
                  <select
                    value={form.severity}
                    onChange={(e) =>
                      setForm({ ...form, severity: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Threshold ({form.threshold}%)
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={form.threshold}
                    onChange={(e) =>
                      setForm({ ...form, threshold: e.target.value })
                    }
                    className="mt-2.5 w-full accent-cyan-400"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Schedule
                </label>
                <select
                  value={form.schedule}
                  onChange={(e) =>
                    setForm({ ...form, schedule: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                >
                  <option value="24/7 Continuous">24/7 Continuous</option>
                  <option value="06:00 – 22:00">06:00 – 22:00</option>
                  <option value="18:00 – 06:00">18:00 – 06:00</option>
                  <option value="Shift A & B">Shift A &amp; B</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="nv-cta-btn cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                Create Mapping
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AnalysisMappingView;
