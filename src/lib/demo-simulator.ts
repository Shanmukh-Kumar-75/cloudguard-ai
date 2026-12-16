import { ModerationLabel } from "@/types/moderation";

/**
 * Deterministic simulated moderation engine used ONLY when AWS credentials
 * are not configured. Produces realistic AWS Rekognition-compatible
 * label structures for academic demonstration.
 */
export async function simulateModerationAnalysis(
  fileName: string,
  fileSizeBytes: number
): Promise<{
  labels: ModerationLabel[];
  modelVersion: string;
}> {
  // Simulate realistic cloud API latency (320ms - 580ms)
  const delay = 320 + (fileSizeBytes % 260);
  await new Promise((resolve) => setTimeout(resolve, delay));

  const lower = fileName.toLowerCase();

  if (lower.includes("violence") || lower.includes("weapon") || lower.includes("fight")) {
    return {
      modelVersion: "SIMULATED-DEMO-v1",
      labels: [
        { name: "Violence", confidence: 92.4, taxonomyLevel: 1 },
        { name: "Weapon Violence", parentName: "Violence", confidence: 88.7, taxonomyLevel: 2 },
        { name: "Weapons", parentName: "Violence", confidence: 84.2, taxonomyLevel: 2 },
      ],
    };
  }

  if (lower.includes("explicit") || lower.includes("nsfw") || lower.includes("nudity")) {
    return {
      modelVersion: "SIMULATED-DEMO-v1",
      labels: [
        { name: "Explicit Nudity", confidence: 96.1, taxonomyLevel: 1 },
        { name: "Exposed Male/Female Genitalia", parentName: "Explicit Nudity", confidence: 94.3, taxonomyLevel: 2 },
      ],
    };
  }

  if (lower.includes("alcohol") || lower.includes("review") || lower.includes("party")) {
    return {
      modelVersion: "SIMULATED-DEMO-v1",
      labels: [
        { name: "Alcohol", confidence: 71.5, taxonomyLevel: 1 },
        { name: "Alcoholic Beverages", parentName: "Alcohol", confidence: 68.9, taxonomyLevel: 2 },
      ],
    };
  }

  if (lower.includes("disturbing") || lower.includes("gore")) {
    return {
      modelVersion: "SIMULATED-DEMO-v1",
      labels: [
        { name: "Visually Disturbing", confidence: 86.4, taxonomyLevel: 1 },
        { name: "Blood & Gore", parentName: "Visually Disturbing", confidence: 81.2, taxonomyLevel: 2 },
      ],
    };
  }

  // Default: Safe image (with optional low-confidence benign signal or empty)
  return {
    modelVersion: "SIMULATED-DEMO-v1",
    labels: [],
  };
}
