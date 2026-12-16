"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Monitor,
  Network,
  Cpu,
  HardDrive,
  ScanEye,
  ShieldCheck,
  ArrowRight,
  Cloud,
  Lock,
} from "lucide-react";

const ARCHITECTURE_NODES = [
  {
    id: "frontend",
    icon: Monitor,
    name: "Next.js Frontend",
    role: "Client UI & Validation",
    protocol: "HTTPS / Multipart",
    description:
      "Provides drag-and-drop image upload, client-side preview, policy threshold controls, and real-time moderation result visualization.",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/25",
    ring: "ring-blue-500/40",
  },
  {
    id: "apigateway",
    icon: Network,
    name: "Amazon API Gateway",
    role: "RESTful Entrypoint",
    protocol: "Throttled REST",
    description:
      "Acts as the secure, throttled HTTP entrypoint routing multipart/form-data or base64 payloads to serverless compute.",
    color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25",
    ring: "ring-indigo-500/40",
  },
  {
    id: "lambda",
    icon: Cpu,
    name: "AWS Lambda",
    role: "Serverless Orchestrator",
    protocol: "IAM Role Exec",
    description:
      "Validates MIME types and payload size, persists audit objects to S3, invokes Rekognition, and applies the Policy Decision Engine.",
    color: "text-amber-400 bg-amber-500/10 border-amber-500/25",
    ring: "ring-amber-500/40",
  },
  {
    id: "s3",
    icon: HardDrive,
    name: "Amazon S3",
    role: "Encrypted Object Storage",
    protocol: "SSE-S3 Bucket",
    description:
      "Stores uploaded images in private, encrypted buckets with lifecycle rules for temporary moderation artifacts and audit compliance.",
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    ring: "ring-emerald-500/40",
  },
  {
    id: "rekognition",
    icon: ScanEye,
    name: "Amazon Rekognition",
    role: "ML Visual Inference",
    protocol: "DetectModerationLabels",
    description:
      "Executes DetectModerationLabels to return hierarchical unsafe-content categories and confidence scores (0–100%).",
    color: "text-purple-400 bg-purple-500/10 border-purple-500/25",
    ring: "ring-purple-500/40",
  },
  {
    id: "results",
    icon: ShieldCheck,
    name: "Moderation Results",
    role: "Policy Verdict & Audit",
    protocol: "Structured JSON",
    description:
      "Returns SAFE, REVIEW_REQUIRED, or FLAGGED verdicts with confidence breakdowns to the dashboard and history store.",
    color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    ring: "ring-cyan-500/40",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Image Upload",
    detail:
      "User selects or drags a JPG, PNG, or WEBP image into the CloudGuard AI workspace. Client-side checks verify format and 4 MB limit.",
  },
  {
    step: "02",
    title: "Amazon S3 Storage",
    detail:
      "In the production AWS pipeline, the validated image is stored in a private Amazon S3 bucket with server-side encryption (SSE-S3).",
  },
  {
    step: "03",
    title: "AWS Lambda Processing",
    detail:
      "An AWS Lambda function (or Next.js server route) is triggered to orchestrate the moderation request without exposing IAM keys to the browser.",
  },
  {
    step: "04",
    title: "Amazon Rekognition Analysis",
    detail:
      "The DetectModerationLabels API scans the image bytes and returns hierarchical moderation labels with confidence scores.",
  },
  {
    step: "05",
    title: "Moderation Decision Engine",
    detail:
      "CloudGuard AI compares the highest confidence score against the configured Strict, Balanced, or Lenient threshold.",
  },
  {
    step: "06",
    title: "Results Returned to User",
    detail:
      "The structured JSON verdict (SAFE, REVIEW_REQUIRED, or FLAGGED) is rendered with confidence bars and logged to the dashboard.",
  },
];

export default function ArchitecturePage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("rekognition");
  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ||
    ARCHITECTURE_NODES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">
            Cloud Solutions Blueprint
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            System Architecture &amp; Pipeline Workflow
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            End-to-end serverless AWS architecture for automated visual content
            moderation using Amazon Rekognition.
          </p>
        </div>

        <Link
          href="/moderate"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-colors hover:bg-blue-500"
        >
          <span>Test Pipeline Live</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Visual Architecture Blueprint */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
            Interactive Cloud Architecture Diagram
          </h2>
          <span className="text-xs text-slate-500">
            Select any component to inspect its role
          </span>
        </div>

        <div className="mt-4 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070b16] bg-grid-pattern p-5 sm:p-8">
          {/* AWS Boundary Badge */}
          <div className="mb-5 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-300">
              <Cloud className="h-3.5 w-3.5" />
              <span>AWS Cloud Boundary • IAM Isolated Backend</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <Lock className="h-3 w-3 text-emerald-400" />
              <span>Zero Client Credential Exposure</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = node.icon;
              const isSelected = node.id === selectedNodeId;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`group flex flex-1 flex-col items-center rounded-xl border p-4 text-center transition-all duration-150 focus:outline-none ${
                      isSelected
                        ? `border-blue-500/60 bg-[#0d1629] ring-2 ${node.ring} shadow-lg shadow-black/40`
                        : "border-white/[0.08] bg-[#0a101f]/95 hover:border-white/[0.18] hover:bg-[#0d1528]"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${node.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-3 text-xs font-semibold text-white">
                      {node.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {node.role}
                    </div>
                    <span className="mt-2.5 rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-inset ring-white/[0.06]">
                      {node.protocol}
                    </span>
                  </button>
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div className="flex items-center justify-center text-slate-500">
                      <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Selected Node Detail Inspector */}
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0a101f]/95 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border ${activeNode.color}`}
                >
                  <activeNode.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {activeNode.name}
                  </div>
                  <div className="text-xs text-slate-400">{activeNode.role}</div>
                </div>
              </div>
              <span className="rounded-md border border-white/[0.08] bg-[#050811] px-2.5 py-1 font-mono text-[11px] text-blue-300">
                {activeNode.protocol}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {activeNode.description}
            </p>
          </div>
        </div>
      </section>

      {/* Service Role Breakdown */}
      <section className="mt-14">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
          AWS Service Responsibilities
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARCHITECTURE_NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = node.id === selectedNodeId;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                  isSelected
                    ? "border-blue-500/40 bg-[#0d1629]"
                    : "border-white/[0.07] bg-[#0a101f] hover:border-white/[0.14]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border ${node.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {node.name}
                      </h3>
                      <p className="text-xs text-slate-400">{node.role}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed text-slate-300">
                  {node.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Workflow */}
      <section id="workflow" className="mt-14 scroll-mt-24">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
          How It Works — 6-Stage Moderation Pipeline
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/[0.07] bg-[#0a101f] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-blue-400 ring-1 ring-inset ring-blue-500/20">
                  STAGE {item.step}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
