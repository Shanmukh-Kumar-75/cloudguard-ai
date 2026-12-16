"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Activity,
  Search,
  Trash2,
  Database,
  Plus,
  X,
  Eye,
} from "lucide-react";
import { ModerationResult, ModerationStatus } from "@/types/moderation";
import {
  clearHistory,
  DEMO_SEED_HISTORY,
  getServerHistorySnapshot,
  loadHistory,
  subscribeHistory,
} from "@/lib/storage";

const emptySubscribe = () => () => {};

export default function DashboardPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const storedRecords = useSyncExternalStore(
    subscribeHistory,
    loadHistory,
    getServerHistorySnapshot
  );

  // When session history is empty, allow toggling between empty state and demo seed
  const [demoModePreference, setDemoModePreference] = useState<
    "auto" | "loaded" | "cleared"
  >("auto");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | ModerationStatus>(
    "ALL"
  );
  const [selectedRecord, setSelectedRecord] =
    useState<ModerationResult | null>(null);

  const isDemoSeeded =
    isClient &&
    storedRecords.length === 0 &&
    demoModePreference !== "cleared";

  const records = useMemo(() => {
    if (!isClient) return [];
    if (storedRecords.length > 0) return storedRecords;
    return demoModePreference === "cleared" ? [] : DEMO_SEED_HISTORY;
  }, [isClient, storedRecords, demoModePreference]);

  useEffect(() => {
    if (!selectedRecord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRecord(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedRecord]);

  const stats = useMemo(() => {
    const total = records.length;
    const safe = records.filter((r) => r.status === "SAFE").length;
    const flagged = records.filter((r) => r.status === "FLAGGED").length;
    const review = records.filter(
      (r) => r.status === "REVIEW_REQUIRED"
    ).length;
    return { total, safe, flagged, review };
  }, [records]);

  const chartData = useMemo(
    () => [
      { name: "Safe", count: stats.safe, color: "#10b981" },
      { name: "Review", count: stats.review, color: "#f59e0b" },
      { name: "Flagged", count: stats.flagged, color: "#f43f5e" },
    ],
    [stats]
  );

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of records) {
      counts.set(r.topCategory, (counts.get(r.topCategory) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesStatus =
        statusFilter === "ALL" || r.status === statusFilter;
      const matchesSearch =
        r.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.topCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [records, searchQuery, statusFilter]);

  const handleClear = () => {
    clearHistory();
    setDemoModePreference("cleared");
    setSelectedRecord(null);
  };

  const handleLoadDemo = () => {
    setDemoModePreference("loaded");
  };

  const pct = (part: number) =>
    stats.total > 0 ? `${Math.round((part / stats.total) * 100)}%` : "0%";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
            Security Operations &amp; Audit
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            Moderation Analytics Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Monitor image moderation volume, verdict breakdowns, and historical
            audit logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isDemoSeeded && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300">
              <Database className="h-3.5 w-3.5" />
              Demo Sample Dataset
            </span>
          )}
          <Link
            href="/moderate"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-colors hover:bg-blue-500"
          >
            <Plus className="h-3.5 w-3.5" />
            New Scan
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-5">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Total Images Analyzed</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Activity className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div className="text-3xl font-bold tracking-tight text-white tabular-nums">
              {stats.total}
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              {isDemoSeeded ? "DEMO SEED" : "SESSION LOG"}
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-5">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Safe Images</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div className="text-3xl font-bold tracking-tight text-emerald-400 tabular-nums">
              {stats.safe}
            </div>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300 tabular-nums">
              {pct(stats.safe)}
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-5">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Review Required</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div className="text-3xl font-bold tracking-tight text-amber-400 tabular-nums">
              {stats.review}
            </div>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300 tabular-nums">
              {pct(stats.review)}
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-5">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Flagged Images</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
              <ShieldAlert className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div className="text-3xl font-bold tracking-tight text-rose-400 tabular-nums">
              {stats.flagged}
            </div>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-rose-300 tabular-nums">
              {pct(stats.flagged)}
            </span>
          </div>
        </div>
      </div>

      {/* Charts + Table */}
      <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left Column: Visualizations */}
        <div className="space-y-6 lg:col-span-4">
          {/* Verdict Distribution Chart */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
              Verdict Distribution
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Moderation outcomes across analyzed assets
            </p>

            <div className="mt-5 h-56 w-full">
              {isClient ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.1)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(255,255,255,0.03)" }}
                      contentStyle={{
                        backgroundColor: "#050811",
                        borderColor: "rgba(255,255,255,0.1)",
                        borderRadius: "10px",
                        fontSize: "12px",
                        color: "#f8fafc",
                      }}
                    />
                    <Bar
                      dataKey="count"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={52}
                      animationDuration={250}
                    >
                      {chartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-xl bg-white/[0.02]" />
              )}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
              Top Detected Categories
            </h2>
            <div className="mt-4 space-y-3">
              {categoryBreakdown.length === 0 ? (
                <p className="text-xs text-slate-500">No records available.</p>
              ) : (
                categoryBreakdown.map((item) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">
                        {item.category}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {item.count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{
                          width: `${
                            stats.total > 0
                              ? Math.round((item.count / stats.total) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Recent Analysis Table */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6 lg:col-span-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                Recent Analysis History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Click any row to inspect detailed moderation findings
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  aria-label="Search analysis history"
                  placeholder="Search file or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-lg border border-white/[0.1] bg-[#050811] py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by moderation status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "ALL" | ModerationStatus)
                }
                className="rounded-lg border border-white/[0.1] bg-[#050811] px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="SAFE">Safe</option>
                <option value="REVIEW_REQUIRED">Review Required</option>
                <option value="FLAGGED">Flagged</option>
              </select>

              {records.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#050811] px-2.5 py-1.5 text-xs text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-300"
                  title="Clear history"
                  aria-label="Clear history"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLoadDemo}
                  className="rounded-lg border border-white/[0.1] bg-[#050811] px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
                >
                  Load Demo Data
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/[0.08] py-14 text-center text-xs text-slate-500">
                No moderation records match your current filter.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/[0.07] text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="pb-3 font-medium">File Name</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Top Category</th>
                    <th className="pb-3 font-medium">Mode</th>
                    <th className="pb-3 font-medium text-right">Time</th>
                    <th className="pb-3 font-medium text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {filteredRecords.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedRecord(item)}
                      className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="py-3.5 font-medium text-slate-200 max-w-[180px] truncate">
                        {item.fileName}
                      </td>
                      <td className="py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.status === "SAFE"
                              ? "bg-emerald-500/10 text-emerald-300"
                              : item.status === "REVIEW_REQUIRED"
                              ? "bg-amber-500/10 text-amber-300"
                              : "bg-rose-500/10 text-rose-300"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.status === "SAFE"
                                ? "bg-emerald-400"
                                : item.status === "REVIEW_REQUIRED"
                                ? "bg-amber-400"
                                : "bg-rose-400"
                            }`}
                          />
                          {item.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-300">
                        {item.topCategory}
                      </td>
                      <td className="py-3.5">
                        <span className="rounded border border-white/[0.06] bg-[#050811] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          {item.mode === "LIVE_AWS" ? "AWS LIVE" : "DEMO"}
                        </span>
                      </td>
                      <td className="py-3.5 text-right font-mono text-slate-500 tabular-nums">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedRecord(item);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 text-[11px] text-slate-300 hover:bg-white/[0.07]"
                        >
                          <Eye className="h-3 w-3" />
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Analysis Detail Modal */}
      {selectedRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-record-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0a101f] p-6 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
                  Analysis Audit Record
                </span>
                <h3
                  id="audit-record-title"
                  className="mt-1 text-base font-semibold text-white break-all"
                >
                  {selectedRecord.fileName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg border border-white/[0.08] p-1.5 text-slate-400 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {selectedRecord.imageDataUrl && (
                <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#050811]">
                  <img
                    src={selectedRecord.imageDataUrl}
                    alt={selectedRecord.fileName}
                    className="h-44 w-full object-contain"
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-white/[0.06] bg-[#050811] p-3">
                  <div className="text-slate-500">Status</div>
                  <div className="mt-1 font-semibold text-white">
                    {selectedRecord.status.replace("_", " ")}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-[#050811] p-3">
                  <div className="text-slate-500">Top Category</div>
                  <div className="mt-1 font-semibold text-white">
                    {selectedRecord.topCategory}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-[#050811] p-3">
                  <div className="text-slate-500">Policy &amp; Latency</div>
                  <div className="mt-1 font-mono text-slate-200 tabular-nums">
                    {selectedRecord.sensitivity} (≥
                    {selectedRecord.effectiveFlagThreshold ??
                      selectedRecord.thresholdUsed}
                    %) • {selectedRecord.latencyMs} ms
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-[#050811] p-3">
                  <div className="text-slate-500">Execution Mode</div>
                  <div className="mt-1 font-mono text-amber-300">
                    {selectedRecord.mode === "LIVE_AWS"
                      ? "LIVE AWS"
                      : "DEMO SIMULATED"}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs leading-relaxed text-slate-300">
                {selectedRecord.explanation}
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Detected Labels ({selectedRecord.labels.length})
                </div>
                {selectedRecord.labels.length === 0 ? (
                  <p className="mt-2 text-xs text-emerald-300">
                    No moderation labels flagged.
                  </p>
                ) : (
                  <div className="mt-2 space-y-2">
                    {selectedRecord.labels.map((lbl, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#050811] px-3 py-2 text-xs"
                      >
                        <span className="text-slate-200">{lbl.name}</span>
                        <span className="font-mono font-semibold text-blue-400 tabular-nums">
                          {lbl.confidence.toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
