import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
  Layers,
  Sliders,
  BarChart3,
  Lock,
  Zap,
  Cloud,
  UploadCloud,
  Cpu,
  CheckCircle2,
  Terminal,
  AlertTriangle,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Automated Visual Detection",
    description:
      "Identifies explicit content, violence, visually disturbing imagery, and restricted substances using Amazon Rekognition taxonomy.",
  },
  {
    icon: Sliders,
    title: "Configurable Policy Engine",
    description:
      "Enforce Strict, Balanced, or Lenient confidence thresholds to classify images as Safe, Flagged, or Review Required.",
  },
  {
    icon: BarChart3,
    title: "Auditability & Analytics",
    description:
      "Track moderation verdicts, confidence distributions, and historical scan logs in an interactive enterprise dashboard.",
  },
  {
    icon: Lock,
    title: "Zero-Exposure Security",
    description:
      "AWS IAM credentials remain strictly server-side. Uploaded files undergo MIME-type and payload size validation before processing.",
  },
  {
    icon: Zap,
    title: "Low-Latency Pipeline",
    description:
      "Streamlined request handling delivers structured moderation labels, parent-child categories, and verdicts in milliseconds.",
  },
  {
    icon: Layers,
    title: "Dual-Mode Architecture",
    description:
      "Seamlessly switches between Live AWS Rekognition API calls and a clearly labeled Demo Simulation Mode when offline.",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Image Upload & Validation",
    detail:
      "Client uploads JPG, PNG, or WEBP. Server validates MIME type and enforces the 4 MB limit.",
    icon: UploadCloud,
  },
  {
    step: "02",
    title: "Cloud Storage & Lambda",
    detail:
      "In production AWS, API Gateway routes payloads to serverless AWS Lambda and Amazon S3.",
    icon: Cloud,
  },
  {
    step: "03",
    title: "Rekognition ML Inference",
    detail:
      "DetectModerationLabels extracts hierarchical categories and confidence percentages.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Policy Verdict & Audit",
    detail:
      "Decision engine classifies Safe, Flagged, or Review Required with structured audit logs.",
    icon: CheckCircle2,
  },
];

const TECH_STACK = [
  { name: "Next.js 15 & React", role: "Full-Stack App Router", tag: "UI / API" },
  { name: "TypeScript 5", role: "End-to-End Type Safety", tag: "Core" },
  { name: "Tailwind CSS 4", role: "Enterprise Design System", tag: "Styling" },
  { name: "AWS Rekognition", role: "DetectModerationLabels API", tag: "AI / ML" },
  { name: "Amazon S3 & Lambda", role: "Serverless Storage & Compute", tag: "Cloud" },
  { name: "Recharts", role: "Moderation Analytics", tag: "Charts" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.07] bg-[#050811]">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(37,99,235,0.22),transparent)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                <span>Cloud-Based Automated Image Moderation Pipeline</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Enterprise Visual Content Safety,{" "}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Automated.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="font-semibold text-white">CloudGuard AI</strong>{" "}
                is an intelligent cloud moderation platform powered by{" "}
                <strong className="font-semibold text-white">AWS Rekognition</strong>.
                Upload images, detect policy-violating visual categories, inspect
                confidence scores, and enforce automated safety verdicts.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/moderate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 ring-1 ring-inset ring-white/15 transition-all hover:bg-blue-500 active:scale-[0.99]"
                >
                  <span>Start Moderation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/architecture"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white"
                >
                  Explore Architecture
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.06] pt-6 text-xs text-slate-400">
                <span>
                  Developed by Team{" "}
                  <strong className="font-semibold text-slate-200">
                    AI AVENGERS
                  </strong>
                </span>
                <span className="hidden sm:inline text-slate-700">•</span>
                <span>Server-Side AWS SDK v3 Integration</span>
                <span className="hidden sm:inline text-slate-700">•</span>
                <span>Demo Simulation Fallback Ready</span>
              </div>
            </div>

            {/* Right: Architectural Output Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/[0.09] bg-[#0a101f]/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-sm">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    <span>Pipeline Inspection Preview</span>
                  </div>
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    SCHEMA SPEC
                  </span>
                </div>

                {/* Sample Policy Decision Output */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#050811] px-4 py-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-500">
                        Policy Engine Verdicts
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> SAFE
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                          <AlertTriangle className="h-3 w-3" /> REVIEW
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
                          <ShieldCheck className="h-3 w-3" /> FLAGGED
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Example Response Structure */}
                  <div className="rounded-xl border border-white/[0.07] bg-[#050811] p-4 font-mono text-[11px] leading-relaxed text-slate-300">
                    <div className="text-slate-500">
                      {"// POST /api/moderate response format"}
                    </div>
                    <div className="mt-1">{"{"}</div>
                    <div className="pl-3">
                      <span className="text-blue-400">&quot;service&quot;</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;DetectModerationLabels&quot;
                      </span>
                      ,
                    </div>
                    <div className="pl-3">
                      <span className="text-blue-400">&quot;sensitivity&quot;</span>
                      : <span className="text-amber-300">&quot;BALANCED&quot;</span>,
                    </div>
                    <div className="pl-3">
                      <span className="text-blue-400">&quot;thresholdUsed&quot;</span>
                      : <span className="text-indigo-300">75</span>,
                    </div>
                    <div className="pl-3">
                      <span className="text-blue-400">&quot;labels&quot;</span>: [
                      {"{ "}
                      <span className="text-slate-200">name</span>,{" "}
                      <span className="text-slate-200">parentName</span>,{" "}
                      <span className="text-slate-200">confidence</span>
                      {" }"}]
                    </div>
                    <div>{"}"}</div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                    <span>Max Payload: 4 MB (JPG, PNG, WEBP)</span>
                    <Link
                      href="/moderate"
                      className="font-medium text-blue-400 hover:text-blue-300"
                    >
                      Open Workspace →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="border-b border-white/[0.07] bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
              Capabilities
            </span>
            <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Built for Cloud-Scale Content Safety
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Every component is engineered for accuracy, transparency, and
              production-ready AWS integration.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0a101f] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-[#0d1528]"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-white/[0.07] bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
                Pipeline Execution
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                How the Moderation Pipeline Works
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                From image ingestion to automated policy classification in four
                structured stages.
              </p>
            </div>
            <Link
              href="/architecture"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:border-blue-500/30 hover:bg-blue-500/10"
            >
              <span>View Full Architecture</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0a101f] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-blue-400 ring-1 ring-inset ring-blue-500/20">
                        STEP {item.step}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-[#050811] text-slate-300">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack & Security */}
      <section className="bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
                Technology Foundation
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Modern Cloud &amp; Web Stack
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                CloudGuard AI combines a responsive Next.js &amp; TypeScript
                interface with serverless AWS Rekognition integration, ensuring
                strict separation between client presentation and server-side
                credential handling.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0a101f] px-4 py-3.5 transition-colors hover:border-white/[0.14]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {tech.name}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        {tech.role}
                      </div>
                    </div>
                    <span className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-inset ring-white/[0.06]">
                      {tech.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-7 sm:p-8 shadow-xl shadow-black/40">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/35 to-transparent" />
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/25">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      Security &amp; Scalability Highlights
                    </h3>
                    <p className="text-xs text-slate-400">
                      Designed for enterprise compliance &amp; academic rigor
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-[#050811]/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Zero AWS keys in browser bundles — all SDK calls execute
                      exclusively in server-side route handlers.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-[#050811]/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Strict server-side MIME type and 4 MB payload validation
                      preventing malformed uploads.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-[#050811]/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Transparent Demo Mode indicator whenever AWS credentials are
                      not configured.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-[#050811]/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Stateless serverless architecture scales horizontally with
                      API Gateway &amp; AWS Lambda.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
