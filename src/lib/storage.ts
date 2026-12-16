import { ModerationResult } from "@/types/moderation";

const STORAGE_KEY = "cloudguard_ai_history_v1";
const HISTORY_EVENT = "cloudguard-history-change";
const EMPTY_SERVER_SNAPSHOT: ModerationResult[] = [];

let cachedRaw: string | null | undefined = undefined;
let cachedParsed: ModerationResult[] = EMPTY_SERVER_SNAPSHOT;

export const DEMO_SEED_HISTORY: ModerationResult[] = [
  {
    id: "demo-seed-1",
    fileName: "product-catalog-shoe.jpg",
    fileSizeBytes: 412800,
    mimeType: "image/jpeg",
    status: "SAFE",
    mode: "DEMO_SIMULATED",
    thresholdUsed: 75,
    effectiveFlagThreshold: 75,
    effectiveReviewThreshold: 57,
    sensitivity: "BALANCED",
    labels: [],
    topCategory: "Safe Content",
    explanation:
      "No unsafe or policy-violating visual categories were detected above the minimum confidence floor.",
    latencyMs: 384,
    timestamp: "2026-12-16T18:30:00.000Z",
    modelVersion: "SIMULATED-DEMO-v1",
  },
  {
    id: "demo-seed-2",
    fileName: "user-upload-alcohol-party.png",
    fileSizeBytes: 891200,
    mimeType: "image/png",
    status: "REVIEW_REQUIRED",
    mode: "DEMO_SIMULATED",
    thresholdUsed: 75,
    effectiveFlagThreshold: 75,
    effectiveReviewThreshold: 57,
    sensitivity: "BALANCED",
    labels: [
      { name: "Alcohol", confidence: 71.5, taxonomyLevel: 1 },
      {
        name: "Alcoholic Beverages",
        parentName: "Alcohol",
        confidence: 68.9,
        taxonomyLevel: 2,
      },
    ],
    topCategory: "Alcohol",
    explanation:
      'Moderate confidence (71.5%) detected for "Alcohol". Exceeds the 57% review floor and is routed to human-in-the-loop review.',
    latencyMs: 442,
    timestamp: "2026-12-16T17:15:00.000Z",
    modelVersion: "SIMULATED-DEMO-v1",
  },
  {
    id: "demo-seed-3",
    fileName: "flagged-violence-scene.jpg",
    fileSizeBytes: 1245000,
    mimeType: "image/jpeg",
    status: "FLAGGED",
    mode: "DEMO_SIMULATED",
    thresholdUsed: 75,
    effectiveFlagThreshold: 75,
    effectiveReviewThreshold: 57,
    sensitivity: "BALANCED",
    labels: [
      { name: "Violence", confidence: 92.4, taxonomyLevel: 1 },
      {
        name: "Weapon Violence",
        parentName: "Violence",
        confidence: 88.7,
        taxonomyLevel: 2,
      },
    ],
    topCategory: "Violence",
    explanation:
      'Content flagged under "Violence" (92.4% confidence), exceeding the 75% balanced policy threshold.',
    latencyMs: 510,
    timestamp: "2026-12-16T15:10:00.000Z",
    modelVersion: "SIMULATED-DEMO-v1",
  },
];

export function loadHistory(): ModerationResult[] {
  if (typeof window === "undefined") return EMPTY_SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_SERVER_SNAPSHOT;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_SERVER_SNAPSHOT;
    return cachedParsed;
  } catch {
    return EMPTY_SERVER_SNAPSHOT;
  }
}

export function getServerHistorySnapshot(): ModerationResult[] {
  return EMPTY_SERVER_SNAPSHOT;
}

export function subscribeHistory(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(HISTORY_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(HISTORY_EVENT, handler);
  };
}

export function saveHistoryItem(item: ModerationResult): ModerationResult[] {
  if (typeof window === "undefined") return EMPTY_SERVER_SNAPSHOT;
  const current = loadHistory();
  const sanitized: ModerationResult = {
    ...item,
    imageDataUrl:
      item.imageDataUrl && item.imageDataUrl.length < 300_000
        ? item.imageDataUrl
        : undefined,
  };
  const updated = [sanitized, ...current].slice(0, 50);
  try {
    const serialized = JSON.stringify(updated);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = updated;
  } catch {
    const compact = updated.map((r) => ({ ...r, imageDataUrl: undefined }));
    const serialized = JSON.stringify(compact);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = compact;
  }
  window.dispatchEvent(new Event(HISTORY_EVENT));
  return updated;
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  cachedRaw = null;
  cachedParsed = EMPTY_SERVER_SNAPSHOT;
  window.dispatchEvent(new Event(HISTORY_EVENT));
}
