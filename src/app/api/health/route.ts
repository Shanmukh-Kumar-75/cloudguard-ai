import { NextResponse } from "next/server";
import { isAwsConfigured } from "@/lib/aws-rekognition";
import { HealthStatus } from "@/types/moderation";

export async function GET() {
  const awsConfigured = isAwsConfigured();
  const payload: HealthStatus = {
    awsConfigured,
    mode: awsConfigured ? "LIVE_AWS" : "DEMO_SIMULATED",
    region: process.env.AWS_REGION || "us-east-1",
    service: "Amazon Rekognition DetectModerationLabels",
  };

  return NextResponse.json(payload);
}
