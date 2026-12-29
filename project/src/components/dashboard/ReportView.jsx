import { useState } from "react";
import {
  INITIAL_REPORTS,
  REPORT_CATEGORY_BREAKDOWN,
  REPORT_DATA_BY_RANGE,
} from "../../data/dashboardDummyData";

function ReportView({ notify }) {
  const [range, setRange] = useState("7d");
  const current = REPORT_DATA_BY_RANGE[range];
  const maxVal = Math.max(...current.series.map((d) => d.detections), 1);

  const exportCsv = (reportTitle = `nexvision-report-${range}`) => {
    const headers = ["Period", "Detections", "Alerts"];
    const rows = current.series.map((s) => [s.label, s.detections, s.alerts]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${reportTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${link.download}`);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0f192b] p-1 w-fit">
          {[
            { key: "24h", label: "Last 24h" },
            { key: "7d", label: "Last 7 Days" },
            { key: "30d", label: "Last 30 Days" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setRange(item.key)}
              className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                range === item.key
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => exportCsv(`nexvision-analytics-${range}`)}
          className="nv-cta-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
          <span>Export CSV</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {current.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-800/90 bg-[#0d1627]/90 p-4"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-white">
              {kpi.value}
            </p>
            <p
              className={`mt-1 text-xs font-medium ${
                kpi.label === "Critical Alerts"
                  ? "text-emerald-400"
                  : kpi.trend === "up"
                    ? "text-emerald-400"
                    : "text-rose-400"
              }`}
            >
              {kpi.delta} vs prior period
            </p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Bar Chart */}
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1627] p-5 xl:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">
                Detection Volume Trend
              </h3>
              <p className="text-xs text-slate-400">
                Aggregated AI detections across all retrofitted feeds
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-t from-sky-500 to-emerald-400" />
                Detections
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-400/90" />
                Alerts
              </span>
            </div>
          </div>

          <div className="flex h-56 items-end justify-between gap-3 pt-4">
            {current.series.map((d) => {
              const detHeight = Math.max(8, (d.detections / maxVal) * 100);
              const alertHeight = Math.max(
                4,
                Math.min(100, (d.alerts / (maxVal * 0.1)) * 100)
              );
              return (
                <div
                  key={d.label}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-full w-full max-w-[44px] items-end justify-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-sky-600 via-cyan-400 to-emerald-400 transition-all duration-300 group-hover:brightness-110"
                      style={{ height: `${detHeight}%` }}
                      title={`${d.label}: ${d.detections} detections`}
                    />
                    <div
                      className="w-2.5 rounded-t-sm bg-amber-400/85"
                      style={{ height: `${alertHeight * 0.45}%` }}
                      title={`${d.label}: ${d.alerts} alerts`}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl border border-slate-800/90 bg-[#0d1627] p-5 xl:col-span-5">
          <h3 className="text-sm font-bold text-white">
            Detections by Analysis Type
          </h3>
          <p className="mb-5 text-xs text-slate-400">
            Share of classified events (7-day rolling window)
          </p>

          <div className="space-y-4">
            {REPORT_CATEGORY_BREAKDOWN.map((cat) => (
              <div key={cat.name}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-200">{cat.name}</span>
                  <span className="font-mono text-slate-400">
                    {cat.count.toLocaleString()} ({cat.share}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${cat.color}`}
                    style={{ width: `${cat.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Reports Table */}
      <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1627]">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <h3 className="text-sm font-bold text-white">Generated Reports</h3>
          <span className="text-xs text-slate-500">
            Dummy data preview — ready for API integration
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-[#09111f] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3">Report ID</th>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Scope</th>
                <th className="px-5 py-3">Generated</th>
                <th className="px-5 py-3 text-right">Incidents</th>
                <th className="px-5 py-3 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {INITIAL_REPORTS.map((r) => (
                <tr
                  key={r.id}
                  className="transition-colors hover:bg-slate-800/35"
                >
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-cyan-300">
                    {r.id}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-white">
                    {r.title}
                    <div className="text-[11px] font-normal text-slate-500">
                      {r.format}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-300">
                    {r.scope}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-400">
                    {r.generatedAt}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-slate-200">
                    {r.incidents}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => exportCsv(r.title)}
                      className="cursor-pointer rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                    >
                      CSV
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportView;
