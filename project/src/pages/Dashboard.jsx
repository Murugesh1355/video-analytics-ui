import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import NexVisionLogo from "../components/NexVisionLogo";
import {
  INITIAL_ANALYSES,
  INITIAL_CAMERAS,
  INITIAL_MAPPINGS,
  INITIAL_MODELS,
} from "../data/dashboardDummyData";
import {
  AnalysisIcon,
  CameraIcon,
  CloseIcon,
  LiveFeedIcon,
  MappingIcon,
  ModelsIcon,
  ReportIcon,
} from "../components/dashboard/DashboardIcons";
import CamerasView from "../components/dashboard/CamerasView";
import AnalysisView from "../components/dashboard/AnalysisView";
import AnalysisMappingView from "../components/dashboard/AnalysisMappingView";
import LiveFeedView from "../components/dashboard/LiveFeedView";
import ReportView from "../components/dashboard/ReportView";
import ModelsView from "../components/dashboard/ModelsView";

const NAV_ITEMS = [
  {
    id: "cameras",
    label: "Cameras",
    subtitle: "Manage retrofitted CCTV streams and camera health",
    icon: CameraIcon,
  },
  {
    id: "analysis",
    label: "Analysis",
    subtitle: "Configure AI detection rules and compliance policies",
    icon: AnalysisIcon,
  },
  {
    id: "mapping",
    label: "Analysis Mapping",
    subtitle: "Bind AI analysis pipelines to individual camera feeds",
    icon: MappingIcon,
  },
  {
    id: "live-feed",
    label: "Live Analysis Feed",
    subtitle: "Real-time multi-camera monitoring and detection stream",
    icon: LiveFeedIcon,
  },
  {
    id: "report",
    label: "Report",
    subtitle: "Analytics insights, incident summaries, and CSV exports",
    icon: ReportIcon,
  },
  {
    id: "models",
    label: "Available Models",
    subtitle: "Edge AI model registry, versions, and deployment controls",
    icon: ModelsIcon,
  },
];

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("cameras");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [toast, setToast] = useState("");

  // Shared dummy state across dashboard tabs
  const [cameras, setCameras] = useState(INITIAL_CAMERAS);
  const [analyses, setAnalyses] = useState(INITIAL_ANALYSES);
  const [mappings, setMappings] = useState(INITIAL_MAPPINGS);
  const [models, setModels] = useState(INITIAL_MODELS);

  const user = useMemo(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("user") || "null");
      if (saved?.username || saved?.email) return saved;
    } catch {
      // ignore invalid JSON
    }
    return { username: "Operator", email: "operator@nexvision.ai" };
  }, []);

  const notify = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];
  const onlineCount = cameras.filter((c) => c.status === "online").length;

  const userInitial = (user.username || user.email || "U")
    .charAt(0)
    .toUpperCase();

  const renderContent = () => {
    switch (activeTab) {
      case "cameras":
        return (
          <CamerasView
            cameras={cameras}
            setCameras={setCameras}
            notify={notify}
          />
        );
      case "analysis":
        return (
          <AnalysisView
            analyses={analyses}
            setAnalyses={setAnalyses}
            mappings={mappings}
            models={models}
            notify={notify}
          />
        );
      case "mapping":
        return (
          <AnalysisMappingView
            cameras={cameras}
            analyses={analyses}
            mappings={mappings}
            setMappings={setMappings}
            notify={notify}
          />
        );
      case "live-feed":
        return (
          <LiveFeedView
            cameras={cameras}
            mappings={mappings}
            analyses={analyses}
          />
        );
      case "report":
        return <ReportView notify={notify} />;
      case "models":
        return (
          <ModelsView
            models={models}
            setModels={setModels}
            notify={notify}
          />
        );
      default:
        return null;
    }
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#060d18]">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-5">
        <NexVisionLogo compact subtitle="Enterprise Portal" />
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2.5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Platform Menu
        </p>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-all ${
                  isActive
                    ? "border border-cyan-500/30 bg-gradient-to-r from-cyan-500/18 to-emerald-500/10 text-white shadow-[0_0_20px_rgba(14,165,233,0.12)]"
                    : "border border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                    isActive
                      ? "text-cyan-300"
                      : "text-slate-500 group-hover:text-slate-300"
                  }`}
                />
                <span className="flex-1 truncate">{item.label}</span>
                {item.id === "live-feed" && (
                  <span className="nv-live-dot h-2 w-2 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Edge Node Status Card */}
      <div className="border-t border-slate-800/80 p-4">
        <div className="rounded-xl border border-slate-800 bg-[#0b1424] p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <span className="nv-live-dot h-2 w-2 rounded-full bg-emerald-400" />
              System Online
            </span>
            <span className="font-mono text-[10px] text-slate-500">v4.2</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            {onlineCount}/{cameras.length} cameras streaming • Dummy data mode
          </p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-[#080f1d] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-slate-800/80 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-[268px] border-r border-slate-800 shadow-2xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-800/80 bg-[#080f1d]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="cursor-pointer rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
              aria-label="Open menu"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                {activeNav.label}
              </h1>
              <p className="hidden truncate text-xs text-slate-400 sm:block">
                {activeNav.subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((prev) => !prev)}
                className="relative cursor-pointer rounded-lg border border-slate-800 bg-[#0d1627] p-2 text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
                aria-label="Notifications"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
              </button>

              {showNotif && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-700/80 bg-[#0d1627] p-3 shadow-2xl">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-white">
                      Recent Alerts
                    </span>
                    <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-rose-300">
                      2 new
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg border border-slate-800 bg-[#09111f] p-2.5">
                      <p className="font-semibold text-amber-300">
                        CAM_07 • Degraded FPS
                      </p>
                      <p className="mt-0.5 text-slate-400">
                        Latency reached 148ms on Yard Access Road.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-[#09111f] p-2.5">
                      <p className="font-semibold text-rose-300">
                        CAM_08 • Offline
                      </p>
                      <p className="mt-0.5 text-slate-400">
                        No RTSP heartbeat received for 14 minutes.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0d1627] py-1.5 pl-1.5 pr-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-xs font-bold text-white">
                {userInitial}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-white">
                  {user.username || "Operator"}
                </p>
                <p className="max-w-[140px] truncate text-[10px] text-slate-400">
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="relative flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
          <div className="nv-grid-bg pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 mx-auto max-w-[1600px]">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-500/40 bg-[#0d1627]/95 px-4 py-2.5 text-xs font-medium text-cyan-200 shadow-2xl backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
