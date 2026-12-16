export type ModerationStatus = "SAFE" | "FLAGGED" | "REVIEW_REQUIRED";

export type ExecutionMode = "LIVE_AWS" | "DEMO_SIMULATED";

export type PolicySensitivity = "STRICT" | "BALANCED" | "LENIENT";

export interface ModerationLabel {
  name: string;
  parentName?: string;
  confidence: number; // 0 - 100
  taxonomyLevel: number;
}

export interface ModerationResult {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  imageDataUrl?: string; // Stored client-side for preview/history
  status: ModerationStatus;
  mode: ExecutionMode;
  thresholdUsed: number;
  effectiveFlagThreshold: number;
  effectiveReviewThreshold: number;
  sensitivity: PolicySensitivity;
  labels: ModerationLabel[];
  topCategory: string;
  explanation: string;
  latencyMs: number;
  timestamp: string;
  modelVersion: string;
}

export interface HealthStatus {
  awsConfigured: boolean;
  mode: ExecutionMode;
  region: string;
  service: string;
}
