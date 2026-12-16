import { NextRequest, NextResponse } from "next/server";
import {
  analyzeWithAwsRekognition,
  isAwsConfigured,
} from "@/lib/aws-rekognition";
import { simulateModerationAnalysis } from "@/lib/demo-simulator";
import { evaluatePolicy } from "@/lib/policy-engine";
import {
  ModerationResult,
  PolicySensitivity,
} from "@/types/moderation";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel serverless safe)

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const thresholdRaw = formData.get("threshold");
    const sensitivityRaw = formData.get("sensitivity");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "The uploaded file is empty (0 bytes)." },
        { status: 400 }
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file format. Please upload a JPG, PNG, or WEBP image.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          error: "File size exceeds the 4 MB server-side limit.",
        },
        { status: 400 }
      );
    }

    const parsedThreshold = Number(thresholdRaw);
    const threshold = Number.isFinite(parsedThreshold)
      ? Math.min(95, Math.max(50, Math.round(parsedThreshold)))
      : 75;

    const sensitivity: PolicySensitivity =
      sensitivityRaw === "STRICT" ||
      sensitivityRaw === "LENIENT" ||
      sensitivityRaw === "BALANCED"
        ? sensitivityRaw
        : "BALANCED";

    const awsConfigured = isAwsConfigured();
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);

    const analysis = awsConfigured
      ? await analyzeWithAwsRekognition(bytes, 40)
      : await simulateModerationAnalysis(file.name, file.size);

    const policy = evaluatePolicy(analysis.labels, threshold, sensitivity);
    const latencyMs = Date.now() - startTime;

    const result: ModerationResult = {
      id: crypto.randomUUID(),
      fileName: file.name,
      fileSizeBytes: file.size,
      mimeType: file.type,
      status: policy.status,
      mode: awsConfigured ? "LIVE_AWS" : "DEMO_SIMULATED",
      thresholdUsed: threshold,
      effectiveFlagThreshold: policy.effectiveFlagThreshold,
      effectiveReviewThreshold: policy.effectiveReviewThreshold,
      sensitivity,
      labels: analysis.labels,
      topCategory: policy.topCategory,
      explanation: policy.explanation,
      latencyMs,
      timestamp: new Date().toISOString(),
      modelVersion: analysis.modelVersion,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Moderation API error:", error);
    const message =
      error instanceof Error && error.name === "InvalidImageFormatException"
        ? "AWS Rekognition rejected the image bytes as corrupted or invalid."
        : error instanceof Error &&
          (error.name === "UnrecognizedClientException" ||
            error.name === "InvalidSignatureException" ||
            error.name === "AccessDeniedException")
        ? "AWS credentials are configured but rejected by IAM/Rekognition. Check server .env configuration."
        : "Failed to process image moderation request. Please verify the file and try again.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
