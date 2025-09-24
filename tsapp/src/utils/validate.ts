import { JobStatus, JobStatusSucceeded } from "../types/pyannoteTypes";

export function isJobSucceeded(job: JobStatus): job is JobStatusSucceeded {
  return job.status === "succeeded";
}
