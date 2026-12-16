"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Users, Edit3, Check, RotateCcw } from "lucide-react";
import {
  getServerTeamSnapshot,
  getTeamSnapshot,
  resetTeamMembers,
  saveTeamMembers,
  subscribeTeam,
  TeamMember,
} from "@/lib/team-storage";

function getInitials(name: string): string {
  const cleaned = name.replace(/\(.*?\)/g, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function TeamPage() {
  const members = useSyncExternalStore(
    subscribeTeam,
    getTeamSnapshot,
    getServerTeamSnapshot
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  const updateMember = (
    id: string,
    field: keyof TeamMember,
    value: string
  ) => {
    const next = members.map((m) =>
      m.id === id ? { ...m, [field]: value } : m
    );
    saveTeamMembers(next);
  };

  const handleReset = () => {
    setEditingId(null);
    resetTeamMembers();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <Users className="h-3.5 w-3.5" />
            <span>Development Team</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            Team AI AVENGERS
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Academic engineering team behind CloudGuard AI. Click{" "}
            <strong className="text-slate-200">Edit</strong> on any card to
            customize member names and roles (saved locally for your
            presentation).
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.07]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Defaults
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member, index) => {
          const isEditing = editingId === member.id;
          return (
            <div
              key={member.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101f] p-6 transition-colors hover:border-white/[0.15]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/25 to-transparent" />
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 font-mono text-sm font-bold text-blue-300 ring-1 ring-inset ring-blue-400/25">
                    {getInitials(member.name)}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingId(isEditing ? null : member.id)
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isEditing
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-white/[0.1] bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]"
                    }`}
                  >
                    {isEditing ? (
                      <>
                        <Check className="h-3 w-3" />
                        Done
                      </>
                    ) : (
                      <>
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </>
                    )}
                  </button>
                </div>

                {isEditing ? (
                  <div className="mt-5 space-y-2.5">
                    <input
                      type="text"
                      aria-label="Member name"
                      value={member.name}
                      onChange={(e) =>
                        updateMember(member.id, "name", e.target.value)
                      }
                      className="w-full rounded-lg border border-white/[0.12] bg-[#050811] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                      placeholder="Member Name"
                    />
                    <input
                      type="text"
                      aria-label="Member role"
                      value={member.role}
                      onChange={(e) =>
                        updateMember(member.id, "role", e.target.value)
                      }
                      className="w-full rounded-lg border border-white/[0.12] bg-[#050811] px-3 py-2 text-xs text-blue-300 focus:border-blue-500 focus:outline-none"
                      placeholder="Role"
                    />
                    <textarea
                      rows={3}
                      aria-label="Member focus area"
                      value={member.focus}
                      onChange={(e) =>
                        updateMember(member.id, "focus", e.target.value)
                      }
                      className="w-full rounded-lg border border-white/[0.12] bg-[#050811] px-3 py-2 text-xs text-slate-300 focus:border-blue-500 focus:outline-none"
                      placeholder="Focus Area"
                    />
                  </div>
                ) : (
                  <>
                    <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      Member 0{index + 1}
                    </div>
                    <h2 className="mt-1 text-base font-semibold tracking-tight text-white">
                      {member.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-blue-400">
                      {member.role}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {member.focus}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
