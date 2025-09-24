import { writeFile } from "fs/promises";
import { DiarizationEntry } from "../types/pyannoteTypes";
import { TranscriptSegment } from "../types/transcript";

/**
 * Maps diarization speaker IDs to readable roles.
 * e.g., SPEAKER_00 -> Agent
 */
function mapSpeaker(speakerId: string): string {
  if (speakerId === "SPEAKER_00") return "Agent";
  if (speakerId === "SPEAKER_01") return "Caller";
  return "Unknown";
}

/**
 * Finds the speaker for a transcription segment based on start time.
 */
function findSpeaker(
  startTime: number,
  diarizationSegments: DiarizationEntry[]
): string {
  for (const segment of diarizationSegments) {
    if (startTime >= segment.start && startTime <= segment.end) {
      return segment.speaker;
    }
  }
  return "Unknown";
}

/**
 * Builds conversation lines by matching transcription and diarization segments.
 */
export function buildConversationLines(
  transcriptionSegments: TranscriptSegment[],
  diarizationSegments: DiarizationEntry[]
): string[] {
  const conversationLines: string[] = [];

  for (const tSegment of transcriptionSegments) {
    const startTime = tSegment.start;
    const text = tSegment.text.trim();

    const speakerId = findSpeaker(startTime, diarizationSegments);
    const speaker = mapSpeaker(speakerId);

    const line = `${speaker}: ${text}`;
    conversationLines.push(line);
  }

  return conversationLines;
}

/**
 * Builds conversation and saves it to a .txt file
 */
export async function saveConversationToFile(
  transcriptionSegments: TranscriptSegment[],
  diarizationSegments: DiarizationEntry[],
  filePath: string
): Promise<void> {
  const conversationLines = buildConversationLines(
    transcriptionSegments,
    diarizationSegments
  );
  const conversationText = conversationLines.join("\n");

  await writeFile(filePath, conversationText, "utf-8");

  console.log(`Conversation saved to ${filePath}`);
}
