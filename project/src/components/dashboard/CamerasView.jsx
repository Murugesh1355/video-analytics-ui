import { useMemo, useState } from "react";
import { CAMERA_PREVIEWS } from "../../data/dashboardDummyData";
import {
  CloseIcon,
  PlusIcon,
  SearchIcon,
  StatusBadge,
  TrashIcon,
} from "./DashboardIcons";

function CamerasView({ cameras, setCameras, notify }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [form, setForm] = useState({
    name: "",
    zone: "",
    rtspUrl: "rtsp://10.24.8.25:554/stream1",
    resolution: "1920x1080",
    fps: 25,
  });

  const stats = useMemo(() => {
    const online = cameras.filter((c) => c.status === "online").length;
    const warning = cameras.filter((c) => c.status === "warning").length;
    const offline = cameras.filter((c) => c.status === "offline").length;
    const activeFps = cameras.filter((c) => c.fps > 0);
    const avgFps = activeFps.length
      ? Math.round(activeFps.reduce((s, c) => s + c.fps, 0) / activeFps.length)
      : 0;
    return { total: cameras.length, online, warning, offline, avgFps };
  }, [cameras]);

  const filtered = useMemo(() => {
    return cameras.filter((cam) => {
      const matchesStatus =
        statusFilter === "all" || cam.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        cam.id.toLowerCase().includes(q) ||
        cam.name.toLowerCase().includes(q) ||
        cam.zone.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [cameras, search, statusFilter]);

  const handleAddCamera = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.zone.trim()) return;

    const nextNum = String(cameras.length + 1).padStart(2, "0");
    const newCam = {
      id: `CAM_${nextNum}`,
      name: form.name.trim(),
      zone: form.zone.trim(),
      rtspUrl: form.rtspUrl.trim() || "rtsp://10.24.8.99:554/stream1",
      resolution: form.resolution,
      fps: Number(form.fps) || 25,
      status: "online",
      lastSeen: "Just now",
      preview: CAMERA_PREVIEWS[cameras.length % CAMERA_PREVIEWS.length],
      latencyMs: 36,
      uptime: "100%",
    };

    setCameras((prev) => [newCam, ...prev]);
    setForm({
      name: "",
      zone: "",
      rtspUrl: "rtsp://10.24.8.25:554/stream1",
      resolution: "1920x1080",
      fps: 25,
    });
    setShowAddModal(false);
    notify(`Added ${newCam.id} — ${newCam.name}`);
  };

  const toggleCameraStatus = (id) => {
    setCameras((prev) =>
      prev.map((cam) => {
        if (cam.id !== id) return cam;
        const goingOffline = cam.status !== "offline";
        return {
          ...cam,
          status: goingOffline ? "offline" : "online",
          fps: goingOffline ? 0 : 25,
          latencyMs: goingOffline ? 0 : 40,
          lastSeen: goingOffline ? "Just stopped" : "Just now",
        };
      })
    );
    notify(`Updated status for ${id}`);
  };

  const removeCamera = (id) => {
    setCameras((prev) => prev.filter((cam) => cam.id !== id));
    if (selectedCamera?.id === id) setSelectedCamera(null);
    notify(`Removed camera ${id}`);
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "Total Cameras", value: stats.total, accent: "text-white", sub: "Retrofitted RTSP nodes" },
          { label: "Online Feeds", value: stats.online, accent: "text-emerald-400", sub: "Streaming normally" },
          { label: "Attention Needed", value: stats.warning + stats.offline, accent: "text-amber-400", sub: `${stats.warning} degraded • ${stats.offline} offline` },
          { label: "Average Frame Rate", value: `${stats.avgFps} FPS`, accent: "text-cyan-300", sub: "Across active streams" },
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
              placeholder="Search cameras or zones..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0f192b] p-1">
            {["all", "online", "warning", "offline"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  statusFilter === tab
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="nv-cta-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all"
        >
          <PlusIcon />
          <span>Add Camera</span>
        </button>
      </div>

      {/* Camera Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 bg-[#0d1627]/60 p-12 text-center text-sm text-slate-400">
          No cameras match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((cam) => (
            <div
              key={cam.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1627] transition-all hover:border-cyan-500/40"
            >
              {/* Preview */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src={cam.preview}
                  alt={cam.name}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    cam.status === "offline" ? "opacity-35 grayscale" : ""
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 backdrop-blur-sm">
                    {cam.id}
                  </span>
                  <StatusBadge status={cam.status} />
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span>{cam.resolution}</span>
                  <span>{cam.fps} FPS</span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15px] font-semibold text-white">
                  {cam.name}
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">{cam.zone}</p>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg border border-slate-800/80 bg-[#09111f] px-3 py-2 text-[11px]">
                  <div>
                    <span className="text-slate-500">Latency</span>
                    <div className="font-mono font-medium text-slate-200">
                      {cam.latencyMs ? `${cam.latencyMs} ms` : "—"}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Uptime</span>
                    <div className="font-mono font-medium text-slate-200">
                      {cam.uptime}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCamera(cam)}
                    className="flex-1 cursor-pointer rounded-lg border border-cyan-500/30 bg-cyan-500/10 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCameraStatus(cam.id)}
                    className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500"
                  >
                    {cam.status === "offline" ? "Start" : "Pause"}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeCamera(cam.id)}
                    aria-label={`Remove ${cam.name}`}
                    className="cursor-pointer rounded-lg border border-slate-800 p-1.5 text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inspect Camera Modal */}
      {selectedCamera && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0d1627] shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <span className="font-mono text-xs text-cyan-400">
                  {selectedCamera.id}
                </span>
                <h3 className="text-lg font-bold text-white">
                  {selectedCamera.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCamera(null)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-black">
              <img
                src={selectedCamera.preview}
                alt={selectedCamera.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <StatusBadge status={selectedCamera.status} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 p-5 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-500">Zone</p>
                <p className="mt-0.5 font-medium text-slate-100">
                  {selectedCamera.zone}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Resolution / FPS</p>
                <p className="mt-0.5 font-mono text-slate-100">
                  {selectedCamera.resolution} @ {selectedCamera.fps}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Last Heartbeat</p>
                <p className="mt-0.5 font-medium text-slate-100">
                  {selectedCamera.lastSeen}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-3">
                <p className="text-xs text-slate-500">RTSP Endpoint</p>
                <p className="mt-0.5 rounded-lg border border-slate-800 bg-[#09111f] px-3 py-2 font-mono text-xs text-cyan-300">
                  {selectedCamera.rtspUrl}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Camera Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleAddCamera}
            className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1627] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <h3 className="text-base font-bold text-white">Add Camera Feed</h3>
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
                  Camera Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. North Packing Bay"
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Zone / Location
                </label>
                <input
                  type="text"
                  required
                  value={form.zone}
                  onChange={(e) => setForm({ ...form, zone: e.target.value })}
                  placeholder="e.g. Warehouse Wing C"
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  RTSP Stream URL
                </label>
                <input
                  type="text"
                  value={form.rtspUrl}
                  onChange={(e) => setForm({ ...form, rtspUrl: e.target.value })}
                  className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 font-mono text-xs text-cyan-300 outline-none focus:border-cyan-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Resolution
                  </label>
                  <select
                    value={form.resolution}
                    onChange={(e) =>
                      setForm({ ...form, resolution: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    <option value="1280x720">1280x720</option>
                    <option value="1920x1080">1920x1080</option>
                    <option value="2560x1440">2560x1440</option>
                    <option value="3840x2160">3840x2160</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Target FPS
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="60"
                    value={form.fps}
                    onChange={(e) => setForm({ ...form, fps: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-[#131d30] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </div>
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
                Save Camera
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default CamerasView;
