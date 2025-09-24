import "dotenv/config";
import { TranscriptSegment } from "./types/transcript";
import { transcribeAudioFromUrl } from "./services/openAIService";
import { diarizeFile, getJobStatus } from "./services/pyannoteService";
import { DiarizationEntry, JobStatus } from "./types/pyannoteTypes";
import { isJobSucceeded } from "./utils/validate";
import { saveConversationToFile } from "./utils/getConversation";

export async function processDiarization(payload: {
  url: string;
  confidence: boolean;
}): Promise<DiarizationEntry[] | void> {
  const { jobId } = await diarizeFile(payload);

  let jobStatus: JobStatus;
  do {
    jobStatus = await getJobStatus(jobId);
    if (jobStatus.status === "succeeded") {
      return jobStatus.output.diarization;
    } else {
      console.log(`Job still processing... Status: ${jobStatus.status}`);
      await new Promise((resolve) => setTimeout(resolve, 5000)); // Wait 5 seconds
    }
  } while (!isJobSucceeded(jobStatus));
}

async function main(): Promise<void> {
  const audioUrl =
    "https://res.cloudinary.com/daliseiy/video/upload/v1745837854/recording_ay9vmh.ogg";
  const transcript = await transcribeAudioFromUrl(audioUrl);
  console.debug("Audio Transcription generated");
  const segments: TranscriptSegment[] = transcript.segments;

  const diarizationSegments = await processDiarization({
    url: audioUrl,
    confidence: true,
  });
  console.debug(diarizationSegments);
  console.debug("Generating final call transcript");
  await saveConversationToFile(
    segments,
    diarizationSegments!,
    "conversation.txt"
  );
}

main().catch((error) => console.error(error));
