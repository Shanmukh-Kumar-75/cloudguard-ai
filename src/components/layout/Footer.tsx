import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#04070f] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-blue-500 to-indigo-600 ring-1 ring-white/20">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-semibold tracking-tight text-white">
                CloudGuard <span className="text-blue-400">AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Cloud-Based Automated Image Moderation Pipeline Using AWS Rekognition.
              Engineered for automated visual safety screening, deterministic policy
              enforcement, and auditable confidence inspection.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              <span>
                Academic Engineering Project • Team{" "}
                <strong className="font-semibold text-slate-200">AI AVENGERS</strong>
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/moderate"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  Moderation Workspace
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  Analytics Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  System Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
              Project Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  Technical Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  About AI AVENGERS
                </Link>
              </li>
              <li>
                <Link
                  href="/architecture#workflow"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  AWS Pipeline Workflow
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} CloudGuard AI • Team AI AVENGERS.
            Academic Research &amp; Software Engineering Project.
          </p>
          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500">
            <span>Next.js 15</span>
            <span aria-hidden="true">•</span>
            <span>TypeScript</span>
            <span aria-hidden="true">•</span>
            <span>AWS Rekognition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
