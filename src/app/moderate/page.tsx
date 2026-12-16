"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  X,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  ShieldAlert,
  Loader2,
  Cpu,
  Cloud,
  ChevronDown,
  ChevronUp,
  Sliders,
  Sparkles,
  Copy,
  Check,
  Clock,
  Zap,
  Tag,
} from "lucide-react";
import {
  HealthStatus,
  ModerationResult,
  PolicySensitivity,
} from "@/types/moderation";
import { saveHistoryItem } from "@/lib/storage";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 4 * 1024 * 1024;

function createSampleImageFile(
  fileName: string,
  labelText: string,
  bgHex: string
): Promise<File> {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 400;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 640, 400);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 28, 584, 344);
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(28, 28, 584, 344);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "600 24px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("CloudGuard AI — Sample Test Asset", 320, 178);
      ctx.font = "16px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(labelText, 320, 218);
    }
    canvas.toBlob((blob) => {
      const file = new File([blob || new Blob()], fileName, {
        type: "image/png",
      });
      resolve(file);
    }, "image/png");
  });
}

export default function ModeratePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [threshold, setThreshold] = useState<number>(75);
  const [sensitivity, setSensitivity] = useState<PolicySensitivity>("BALANCED");

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ModerationResult | null>(null);
  const [showRawJson, setShowRawJson] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthStatus) => setHealth(data))
      .catch(() => setHealth(null));
  }, []);

  const effectiveFlagThreshold =
    sensitivity === "STRICT"
      ? Math.max(50, threshold - 10)
      : sensitivity === "LENIENT"
      ? Math.min(95, threshold + 10)
      : threshold;
  const effectiveReviewThreshold = Math.max(40, effectiveFlagThreshold - 18);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    setResult(null);
    setDimensions(null);

    if (file.size === 0) {
      setError("The selected file is empty (0 bytes). Please choose a valid image.");
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError(
        "Unsupported file format. Please upload a JPG, PNG, or WEBP image."
      );
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError(
        "File size exceeds the 4 MB limit. Please choose a smaller image."
      );
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreviewUrl(dataUrl);
      const img = new window.Image();
      img.onload = () => {
        setDimensions({ w: img.naturalWidth, h: img.naturalHeight });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect]
  );

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setDimensions(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSamplePreset = async (
    fileName: string,
    labelText: string,
    bgHex: string
  ) => {
    const file = await createSampleImageFile(fileName, labelText, bgHex);
    handleFileSelect(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("threshold", String(threshold));
      formData.append("sensitivity", sensitivity);

      const response = await fetch("/api/moderate", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Moderation request failed.");
      }

      const enriched: ModerationResult = {
        ...data,
        imageDataUrl: previewUrl || undefined,
      };
      setResult(enriched);
      saveHistoryItem(enriched);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyJson = async () => {
    if (!result) return;
    const payload = JSON.stringify(
      {
        ...result,
        imageDataUrl: result.imageDataUrl ? "[omitted]" : undefined,
      },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const statusBadge = (status: ModerationResult["status"]) => {
    if (status === "SAFE") {
      return (
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-sm font-semibold text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          SAFE
        </div>
      );
    }
    if (status === "REVIEW_REQUIRED") {
      return (
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-sm font-semibold text-amber-300">
          <AlertTriangle className="h-4 w-4" />
          REVIEW REQUIRED
        </div>
      );
    }
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-sm font-semibold text-rose-300">
        <ShieldAlert className="h-4 w-4" />
        FLAGGED
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
            Visual Inspection Studio
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            Image Moderation Workspace
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Upload an image to evaluate visual safety categories, confidence
            scores, and automated policy verdicts.
          </p>
        </div>

        {health && !health.awsConfigured && (
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-amber-300">
            <Cpu className="h-4 w-4 shrink-0" />
            <span>DEMO MODE — SIMULATED RESULTS</span>
          </div>
        )}
        {health && health.awsConfigured && (
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-emerald-300">
            <Cloud className="h-4 w-4 shrink-0" />
            <span>LIVE AWS REKOGNITION ({health.region})</span>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left Column: Upload & Policy Controls */}
        <div className="space-y-6 lg:col-span-5">
          {/* Dropzone Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                1. Image Asset Input
              </h2>
              <span className="font-mono text-[11px] text-slate-500">
                MAX 4 MB
              </span>
            </div>

            {!selectedFile ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-dot-pattern px-6 py-12 text-center transition-all duration-150 ${
                  isDragging
                    ? "border-blue-500 bg-blue-500/10 scale-[0.995]"
                    : "border-slate-700/80 bg-[#050811]/70 hover:border-blue-500/50 hover:bg-[#070c1a]"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/25">
                  <UploadCloud className="h-6 w-6" />
                </div>
                <p className="mt-4 text-sm font-medium text-white">
                  Drag &amp; drop an image here, or{" "}
                  <span className="text-blue-400 underline underline-offset-4">
                    browse files
                  </span>
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  JPG, PNG, or WEBP • Validated on client &amp; server
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#050811]">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt={selectedFile.name}
                      className="h-56 w-full object-contain"
                    />
                  )}
                  {isAnalyzing && (
                    <div className="pointer-events-none absolute inset-0 bg-blue-950/25 backdrop-blur-[1px]">
                      <div className="h-12 w-full bg-gradient-to-b from-transparent via-blue-400/25 to-transparent animate-scanline" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="absolute right-2.5 top-2.5 rounded-lg border border-white/10 bg-slate-900/90 p-1.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                    title="Remove image"
                    aria-label="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#050811] px-3.5 py-2.5 text-xs">
                  <span className="truncate font-medium text-slate-200 max-w-[190px]">
                    {selectedFile.name}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 tabular-nums">
                    <span>
                      {selectedFile.type.replace("image/", "").toUpperCase()}
                    </span>
                    {dimensions && (
                      <>
                        <span className="text-slate-700">•</span>
                        <span>
                          {dimensions.w}×{dimensions.h}
                        </span>
                      </>
                    )}
                    <span className="text-slate-700">•</span>
                    <span>{(selectedFile.size / 1024).toFixed(1)} KB</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.07]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Replace Image
                  </button>
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-transparent px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-rose-500/30 hover:text-rose-300"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileSelect(file);
              }}
              className="hidden"
            />

            {/* Quick Sample Presets */}
            <div className="mt-6 border-t border-white/[0.07] pt-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                <span>Quick-Test Sample Images (Demo Presets):</span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSamplePreset(
                      "safe-landscape.png",
                      "Safe Landscape Sample",
                      "#0f291e"
                    )
                  }
                  className="rounded-lg border border-white/[0.08] bg-[#050811] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  Safe
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSamplePreset(
                      "review-alcohol-party.png",
                      "Alcohol / Review Sample",
                      "#2b2109"
                    )
                  }
                  className="rounded-lg border border-white/[0.08] bg-[#050811] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300"
                >
                  Review
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSamplePreset(
                      "flagged-violence-scene.png",
                      "Violence / Flagged Sample",
                      "#2d1219"
                    )
                  }
                  className="rounded-lg border border-white/[0.08] bg-[#050811] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                >
                  Flagged
                </button>
              </div>
            </div>
          </div>

          {/* Policy Controls Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-blue-400" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                2. Policy Configuration
              </h2>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Base Confidence Threshold</span>
                  <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300 tabular-nums ring-1 ring-inset ring-blue-500/25">
                    {threshold}%
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Base confidence threshold"
                  min={50}
                  max={95}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="cloudguard-slider mt-3 w-full"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>50%</span>
                  <span>75%</span>
                  <span>95%</span>
                </div>
              </div>

              <div>
                <span className="text-xs text-slate-400">Policy Sensitivity</span>
                <div
                  role="group"
                  aria-label="Policy sensitivity"
                  className="mt-2 grid grid-cols-3 gap-2"
                >
                  {(["STRICT", "BALANCED", "LENIENT"] as PolicySensitivity[]).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSensitivity(mode)}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                          sensitivity === mode
                            ? "border-blue-500/60 bg-blue-500/15 text-blue-300 shadow-sm"
                            : "border-white/[0.07] bg-[#050811] text-slate-400 hover:border-white/[0.15] hover:text-slate-200"
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
                <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.05] bg-[#050811] px-3 py-2 font-mono text-[11px] text-slate-400 tabular-nums">
                  <span>Review ≥ {effectiveReviewThreshold}%</span>
                  <span className="text-slate-700">|</span>
                  <span>Flagged ≥ {effectiveFlagThreshold}%</span>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-300">
                  {error}
                </div>
              )}

              <button
                type="button"
                disabled={!selectedFile || isAnalyzing}
                onClick={handleAnalyze}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 ring-1 ring-inset ring-white/15 transition-all hover:bg-blue-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    Analyze Image
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Moderation Results */}
        <div className="lg:col-span-7">
          <div className="relative h-full rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                3. Moderation Results
              </h2>
              {result && (
                <span className="font-mono text-[11px] text-slate-500">
                  MODEL: {result.modelVersion}
                </span>
              )}
            </div>

            {!result && !isAnalyzing && (
              <div className="flex h-[460px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#050811] text-slate-400">
                  <ImageIcon className="h-6 w-6" />
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-200">
                  Ready for visual moderation
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                  Upload an image or select a quick-test sample on the left,
                  configure your policy threshold, and click{" "}
                  <strong className="text-slate-300">Analyze Image</strong>.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="flex h-[460px] flex-col items-center justify-center text-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
                </div>
                <p className="mt-5 text-sm font-semibold text-white">
                  Running Visual Moderation Pipeline...
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  Validating payload, scoring categories, and evaluating policy
                </p>
              </div>
            )}

            {result && !isAnalyzing && (
              <div className="mt-5 space-y-6 animate-fade-up">
                {/* Mode Banner */}
                {result.mode === "DEMO_SIMULATED" && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-200">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>
                      <strong className="font-semibold">
                        DEMO MODE — SIMULATED RESULTS:
                      </strong>{" "}
                      AWS credentials are not configured on the server. These
                      labels are generated by the local demonstration engine.
                    </span>
                  </div>
                )}

                {/* Verdict Summary Card */}
                <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#050811] p-5 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    {result.imageDataUrl && (
                      <img
                        src={result.imageDataUrl}
                        alt={result.fileName}
                        className="h-16 w-16 shrink-0 rounded-lg border border-white/[0.1] bg-[#0a101f] object-cover"
                      />
                    )}
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-500">
                        Overall Verdict
                      </div>
                      <div className="mt-1.5">{statusBadge(result.status)}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-4 sm:col-span-7 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Tag className="h-3 w-3" /> Category
                      </div>
                      <div className="mt-1 truncate text-xs font-semibold text-white">
                        {result.topCategory}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Zap className="h-3 w-3" /> Latency
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-slate-200 tabular-nums">
                        {result.latencyMs} ms
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="h-3 w-3" /> Timestamp
                      </div>
                      <div className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                        {new Date(result.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm leading-relaxed text-slate-300">
                  {result.explanation}
                </div>

                {/* Detected Labels */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                      Detected Moderation Labels ({result.labels.length})
                    </h3>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      Policy: {result.sensitivity} (Flag ≥{" "}
                      {result.effectiveFlagThreshold ?? result.thresholdUsed}%)
                    </span>
                  </div>

                  {result.labels.length === 0 ? (
                    <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs text-emerald-300">
                      No policy-violating labels detected above the minimum floor.
                      Image is cleared as Safe Content.
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3">
                      {result.labels.map((label, idx) => {
                        const flagCutoff =
                          result.effectiveFlagThreshold ?? result.thresholdUsed;
                        const reviewCutoff =
                          result.effectiveReviewThreshold ??
                          Math.max(40, flagCutoff - 18);
                        const barColor =
                          label.confidence >= flagCutoff
                            ? "bg-rose-500"
                            : label.confidence >= reviewCutoff
                            ? "bg-amber-400"
                            : "bg-emerald-400";

                        return (
                          <div
                            key={`${label.name}-${idx}`}
                            className="rounded-xl border border-white/[0.07] bg-[#050811] p-4"
                          >
                            <div className="flex items-center justify-between gap-3 text-sm">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-white">
                                  {label.name}
                                </span>
                                {label.parentName && (
                                  <span className="rounded bg-white/[0.05] px-2 py-0.5 text-[11px] text-slate-400">
                                    Parent: {label.parentName}
                                  </span>
                                )}
                                <span className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-[10px] text-blue-300">
                                  L{label.taxonomyLevel}
                                </span>
                              </div>
                              <span className="font-mono text-xs font-semibold text-blue-300 tabular-nums">
                                {label.confidence.toFixed(1)}%
                              </span>
                            </div>

                            {/* Progress bar with effective flag threshold marker */}
                            <div className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                style={{
                                  width: `${Math.min(100, label.confidence)}%`,
                                }}
                              />
                              <div
                                className="absolute inset-y-0 w-0.5 bg-white/80"
                                style={{ left: `${flagCutoff}%` }}
                                title={`Effective Flag Threshold: ${flagCutoff}%`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Raw JSON Inspector */}
                <div className="border-t border-white/[0.07] pt-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowRawJson(!showRawJson)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      {showRawJson ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                      {showRawJson ? "Hide" : "Inspect"} Raw API Response JSON
                    </button>

                    {showRawJson && (
                      <button
                        type="button"
                        onClick={handleCopyJson}
                        className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/[0.07]"
                      >
                        {copiedJson ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy JSON
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {showRawJson && (
                    <pre className="mt-3 max-h-60 overflow-auto rounded-xl border border-white/[0.07] bg-[#04070f] p-4 font-mono text-xs leading-relaxed text-slate-300">
                      {JSON.stringify(
                        {
                          ...result,
                          imageDataUrl: result.imageDataUrl
                            ? "[omitted]"
                            : undefined,
                        },
                        null,
                        2
                      )}
                    </pre>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
