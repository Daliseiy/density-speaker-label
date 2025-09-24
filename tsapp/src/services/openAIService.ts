import OpenAI, { toFile } from "openai";
import { TranscriptResponse } from "../types/transcript";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function transcribeAudioFromUrl(
  audioUrl: string
): Promise<TranscriptResponse> {
  const response = await fetch(audioUrl);
  const transcript = (await client.audio.transcriptions.create({
    file: await toFile(response, "recording.ogg"),
    model: "whisper-1",
    response_format: "verbose_json",
    timestamp_granularities: ["segment"],
  })) as TranscriptResponse;

  console.debug(transcript);
  return transcript;
}
