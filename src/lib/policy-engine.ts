import {
  ModerationLabel,
  ModerationStatus,
  PolicySensitivity,
} from "@/types/moderation";

export function computeEffectiveThresholds(
  threshold: number,
  sensitivity: PolicySensitivity
): {
  flagThreshold: number;
  reviewThreshold: number;
} {
  const flagThreshold =
    sensitivity === "STRICT"
      ? Math.max(50, threshold - 10)
      : sensitivity === "LENIENT"
      ? Math.min(95, threshold + 10)
      : threshold;

  const reviewThreshold = Math.max(40, flagThreshold - 18);
  return { flagThreshold, reviewThreshold };
}

/**
 * Evaluates moderation labels against the configured confidence threshold
 * and sensitivity policy to produce an actionable enterprise verdict.
 */
export function evaluatePolicy(
  labels: ModerationLabel[],
  threshold: number,
  sensitivity: PolicySensitivity
): {
  status: ModerationStatus;
  topCategory: string;
  explanation: string;
  effectiveFlagThreshold: number;
  effectiveReviewThreshold: number;
} {
  const { flagThreshold, reviewThreshold } = computeEffectiveThresholds(
    threshold,
    sensitivity
  );

  if (labels.length === 0) {
    return {
      status: "SAFE",
      topCategory: "Safe Content",
      explanation:
        "No unsafe or policy-violating visual categories were detected above the minimum confidence floor.",
      effectiveFlagThreshold: flagThreshold,
      effectiveReviewThreshold: reviewThreshold,
    };
  }

  // Sort by highest confidence first
  const sorted = [...labels].sort((a, b) => b.confidence - a.confidence);
  const highest = sorted[0];
  const topCategory = highest.parentName || highest.name;

  if (highest.confidence >= flagThreshold) {
    return {
      status: "FLAGGED",
      topCategory,
      explanation: `Content flagged under "${highest.name}" (${highest.confidence.toFixed(
        1
      )}% confidence), exceeding the ${flagThreshold}% ${sensitivity.toLowerCase()} policy threshold.`,
      effectiveFlagThreshold: flagThreshold,
      effectiveReviewThreshold: reviewThreshold,
    };
  }

  if (highest.confidence >= reviewThreshold) {
    return {
      status: "REVIEW_REQUIRED",
      topCategory,
      explanation: `Moderate confidence (${highest.confidence.toFixed(
        1
      )}%) detected for "${highest.name}". Exceeds the ${reviewThreshold}% review floor and is routed to human-in-the-loop review.`,
      effectiveFlagThreshold: flagThreshold,
      effectiveReviewThreshold: reviewThreshold,
    };
  }

  return {
    status: "SAFE",
    topCategory: "Safe Content",
    explanation: `Highest detected signal ("${highest.name}" at ${highest.confidence.toFixed(
      1
    )}%) is below the ${reviewThreshold}% review threshold. Cleared as safe.`,
    effectiveFlagThreshold: flagThreshold,
    effectiveReviewThreshold: reviewThreshold,
  };
}
