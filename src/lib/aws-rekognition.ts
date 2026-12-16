import {
  RekognitionClient,
  DetectModerationLabelsCommand,
} from "@aws-sdk/client-rekognition";
import { ModerationLabel } from "@/types/moderation";

export function isAwsConfigured(): boolean {
  return Boolean(
    process.env.AWS_ACCESS_KEY_ID &&
      process.env.AWS_SECRET_ACCESS_KEY &&
      process.env.AWS_ACCESS_KEY_ID.trim() !== "" &&
      process.env.AWS_SECRET_ACCESS_KEY.trim() !== ""
  );
}

export async function analyzeWithAwsRekognition(
  imageBytes: Uint8Array,
  minConfidence = 40
): Promise<{
  labels: ModerationLabel[];
  modelVersion: string;
}> {
  const region = process.env.AWS_REGION || "us-east-1";

  const client = new RekognitionClient({
    region,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });

  const command = new DetectModerationLabelsCommand({
    Image: {
      Bytes: imageBytes,
    },
    MinConfidence: minConfidence,
  });

  const response = await client.send(command);

  const labels: ModerationLabel[] = (response.ModerationLabels || []).map(
    (item) => ({
      name: item.Name || "Unknown",
      parentName: item.ParentName || undefined,
      confidence: Number((item.Confidence ?? 0).toFixed(2)),
      taxonomyLevel: item.TaxonomyLevel ?? 1,
    })
  );

  return {
    labels,
    modelVersion: response.ModerationModelVersion || "7.0",
  };
}
