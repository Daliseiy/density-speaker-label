import { DiarizePayload, JobStatus } from "../types/pyannoteTypes";
import { apiRequest } from "../utils/api";

const DIARIZE_URL = "https://api.pyannote.ai/v1/diarize";
const JOB_STATUS_URL = "https://api.pyannote.ai/v1/jobs";
const PYANNOTE_API_KEY = process.env.PYANNOTE_API_KEY;

if (!PYANNOTE_API_KEY) {
  throw new Error("PYANNOTE_API_KEY environment variable is missing.");
}

export async function diarizeFile(
  payload: DiarizePayload
): Promise<{ jobId: string; status: string }> {
  const headers = {
    Authorization: `Bearer ${PYANNOTE_API_KEY}`,
    "Content-Type": "application/json",
  };

  return apiRequest(DIARIZE_URL, "POST", headers, payload);
}

export async function getJobStatus(jobId: string): Promise<JobStatus> {
  const headers = {
    Authorization: `Bearer ${PYANNOTE_API_KEY}`,
  };

  return apiRequest(`${JOB_STATUS_URL}/${jobId}`, "GET", headers);
}
