"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Search, FileText } from "lucide-react";

const DOC_SECTIONS = [
  {
    id: "abstract",
    num: "01",
    title: "Abstract",
    body: "CloudGuard AI is a cloud-based automated image moderation pipeline designed to detect, classify, and filter potentially inappropriate visual content at scale. Leveraging Amazon Rekognition's DetectModerationLabels API alongside a configurable policy decision engine, the platform evaluates uploaded images and returns actionable verdicts (SAFE, REVIEW_REQUIRED, or FLAGGED) with hierarchical category labels and confidence scores.",
  },
  {
    id: "introduction",
    num: "02",
    title: "Introduction",
    body: "Modern digital platforms, e-commerce marketplaces, and social networks process millions of user-generated images daily. Manual content moderation is slow, costly, and exposes human reviewers to distressing material. CloudGuard AI automates first-line visual moderation using managed cloud machine learning services.",
  },
  {
    id: "problem-statement",
    num: "03",
    title: "Problem Statement",
    body: "Organizations lack an accessible, transparent, and configurable moderation pipeline that combines automated deep-learning inference with human-in-the-loop escalation thresholds while keeping cloud credentials secure.",
  },
  {
    id: "objectives",
    num: "04",
    title: "Project Objectives",
    body: "1) Build an enterprise-grade web interface for image upload and moderation. 2) Integrate AWS Rekognition DetectModerationLabels securely on the server. 3) Implement a configurable policy engine (Strict, Balanced, Lenient). 4) Provide an analytics dashboard and audit history. 5) Support a clearly labeled Demo Simulation Mode when AWS credentials are not configured.",
  },
  {
    id: "existing-system",
    num: "05",
    title: "Existing System",
    body: "Traditional moderation relies on manual human review queues or brittle keyword/hash matching. These approaches fail to scale with real-time uploads and cannot detect novel visual policy violations.",
  },
  {
    id: "proposed-system",
    num: "06",
    title: "Proposed System",
    body: "CloudGuard AI introduces a stateless, serverless-ready pipeline: Frontend → API Gateway → AWS Lambda → Amazon S3 → Amazon Rekognition → Policy Decision Engine → Dashboard. Every image is validated, analyzed, and logged with full confidence transparency.",
  },
  {
    id: "requirements",
    num: "07",
    title: "System Requirements",
    body: "Hardware: Standard cloud/client workstation (4 GB+ RAM). Software: Node.js 18+, Next.js 15, TypeScript 5, Tailwind CSS 4, AWS SDK v3 (@aws-sdk/client-rekognition), and an AWS account with IAM permissions for Rekognition (optional for Demo Mode).",
  },
  {
    id: "technologies",
    num: "08",
    title: "Technologies Used",
    body: "Frontend: Next.js App Router, React, TypeScript, Tailwind CSS, Lucide Icons, Recharts. Backend: Next.js Route Handlers, AWS SDK v3. Cloud Services: Amazon Rekognition, Amazon S3, AWS Lambda, Amazon API Gateway.",
  },
  {
    id: "architecture",
    num: "09",
    title: "System Architecture",
    body: "The system separates client presentation from server-side AWS SDK execution. Uploaded images are validated for MIME type (JPG, PNG, WEBP) and size (max 4 MB) before being passed to DetectModerationLabels.",
  },
  {
    id: "methodology",
    num: "10",
    title: "Methodology",
    body: "Images are ingested as binary buffers, analyzed by AWS Rekognition's pre-trained deep learning models, and mapped to a two-tier taxonomy (Parent Category and Specific Label). The Policy Engine then compares the peak confidence score against user-defined thresholds.",
  },
  {
    id: "implementation",
    num: "11",
    title: "Implementation",
    body: "Implemented modularly across src/app/api/moderate/route.ts (server validation & orchestration), src/lib/aws-rekognition.ts (AWS SDK v3 client), src/lib/demo-simulator.ts (offline demonstration fallback), and src/lib/policy-engine.ts (verdict classification).",
  },
  {
    id: "testing",
    num: "12",
    title: "Testing",
    body: "Verified file type rejection (non-image files), payload size enforcement (>4 MB), all three policy verdicts (SAFE, REVIEW_REQUIRED, FLAGGED), dashboard filtering, and production Next.js build compilation.",
  },
  {
    id: "results",
    num: "13",
    title: "Results",
    body: "The platform successfully processes image uploads, renders confidence score bars, persists analysis history locally, and clearly distinguishes Live AWS mode from Demo Simulation mode.",
  },
  {
    id: "advantages",
    num: "14",
    title: "Advantages",
    body: "Zero-exposure server-side credential handling, instant threshold tuning, reduced human reviewer fatigue, and seamless offline academic demonstration support.",
  },
  {
    id: "limitations",
    num: "15",
    title: "Limitations",
    body: "Live AWS Rekognition inference requires active AWS IAM credentials and network access. Client-side history uses browser LocalStorage rather than a persistent cloud database in the standalone demo.",
  },
  {
    id: "future-enhancements",
    num: "16",
    title: "Future Enhancements",
    body: "Integration with Amazon DynamoDB for multi-user audit logs, Amazon Cognito for role-based access control, and AWS Step Functions for asynchronous video moderation.",
  },
  {
    id: "conclusion",
    num: "17",
    title: "Conclusion",
    body: "CloudGuard AI demonstrates how modern web engineering and managed cloud AI services can be combined to build a secure, scalable, and transparent automated image moderation platform.",
  },
  {
    id: "references",
    num: "18",
    title: "References",
    body: "1) AWS Rekognition Developer Guide — DetectModerationLabels API. 2) Next.js 15 App Router Documentation. 3) AWS Well-Architected Framework — Security Pillar.",
  },
];

export default function DocsPage() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>("abstract");

  const filteredSections = useMemo(() => {
    if (!query.trim()) return DOC_SECTIONS;
    const q = query.toLowerCase();
    return DOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Technical Reference</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            CloudGuard AI — Project Documentation
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Academic &amp; engineering documentation for{" "}
            <strong className="text-slate-200">
              Cloud-Based Automated Image Moderation Pipeline Using AWS
              Rekognition
            </strong>{" "}
            by Team <strong className="text-slate-200">AI AVENGERS</strong>.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            aria-label="Filter documentation sections"
            placeholder="Filter documentation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-white/[0.1] bg-[#0a101f] py-2 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar TOC */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-white/[0.08] bg-[#0a101f] p-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Table of Contents
              </h2>
              <span className="font-mono text-[10px] text-slate-500">
                {DOC_SECTIONS.length}
              </span>
            </div>
            <nav className="mt-3 space-y-0.5 max-h-[70vh] overflow-y-auto pr-1">
              {DOC_SECTIONS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveId(sec.id)}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                      isActive
                        ? "bg-blue-500/15 font-medium text-blue-300"
                        : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-slate-500">
                      {sec.num}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="space-y-4 lg:col-span-9">
          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/[0.08] py-16 text-center text-sm text-slate-500">
              No documentation sections match &quot;{query}&quot;.
            </div>
          ) : (
            filteredSections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                onMouseEnter={() => setActiveId(sec.id)}
                className="scroll-mt-24 rounded-2xl border border-white/[0.07] bg-[#0a101f] p-6 transition-colors hover:border-white/[0.13]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 items-center rounded-md bg-blue-500/10 px-2 font-mono text-[11px] font-semibold text-blue-400 ring-1 ring-inset ring-blue-500/20">
                    {sec.num}
                  </span>
                  <h2 className="text-lg font-semibold tracking-tight text-white">
                    {sec.title}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {sec.body}
                </p>
              </section>
            ))
          )}

          <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#070b16] px-5 py-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-400" />
              <span>CloudGuard AI Technical Specification • Team AI AVENGERS</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              18 Sections
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
