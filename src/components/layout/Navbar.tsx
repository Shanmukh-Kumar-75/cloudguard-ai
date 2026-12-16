"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Menu, X, Cloud, Cpu, ArrowRight } from "lucide-react";
import { HealthStatus } from "@/types/moderation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/moderate", label: "Moderate" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/architecture", label: "Architecture" },
  { href: "/docs", label: "Documentation" },
  { href: "/team", label: "Team" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileOpen = openMenuPath === pathname;
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthStatus) => setHealth(data))
      .catch(() => setHealth(null));
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050811]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#050811]/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-blue-500 to-indigo-600 shadow-md shadow-blue-950/60 ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-[1.03]">
            <ShieldCheck className="h-[18px] w-[18px] text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] font-semibold tracking-tight text-white">
                CloudGuard
              </span>
              <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[11px] font-semibold tracking-tight text-blue-400 ring-1 ring-inset ring-blue-400/25">
                AI
              </span>
            </div>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
              AI AVENGERS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? "bg-slate-800/95 text-white shadow-sm ring-1 ring-white/10"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Status + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {health && (
            <div
              className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                health.awsConfigured
                  ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                  : "border-amber-500/25 bg-amber-500/10 text-amber-300"
              }`}
              title={
                health.awsConfigured
                  ? `Connected to ${health.service} (${health.region})`
                  : "AWS credentials not configured — running in Demo Mode"
              }
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  health.awsConfigured ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {health.awsConfigured ? (
                <>
                  <Cloud className="h-3.5 w-3.5" />
                  <span>AWS Live</span>
                </>
              ) : (
                <>
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Demo Mode</span>
                </>
              )}
            </div>
          )}

          <Link
            href="/moderate"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm shadow-blue-950/50 ring-1 ring-inset ring-white/15 transition-all hover:bg-blue-500 active:scale-[0.99]"
          >
            <span>Start Moderation</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpenMenuPath(mobileOpen ? null : pathname)}
          className="inline-flex items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#070c18] px-4 py-4 md:hidden animate-fade-up">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpenMenuPath(null)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-800/90 text-white ring-1 ring-white/10"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  )}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-white/[0.07] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span
                  className={`h-2 w-2 rounded-full ${
                    health?.awsConfigured ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                <span>
                  {health?.awsConfigured
                    ? "AWS Rekognition Live"
                    : "Demo Mode — Simulated"}
                </span>
              </div>
              <Link
                href="/moderate"
                onClick={() => setOpenMenuPath(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white"
              >
                Start Moderation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
