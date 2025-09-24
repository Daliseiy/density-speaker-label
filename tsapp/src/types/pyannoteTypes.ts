// src/types/pyannote.ts

export interface DiarizationEntry {
  speaker: string;
  start: number;
  end: number;
}

export interface JobStatusPending {
  jobId: string;
  status: "pending" | "created";
  createdAt: string;
  updatedAt: string;
  output?: {
    voiceprint: string;
    warning?: string;
  };
}

export interface JobStatusSucceeded {
  jobId: string;
  status: "succeeded";
  createdAt: string;
  updatedAt: string;
  output: {
    diarization: DiarizationEntry[];
    confidence: {
      score: number[];
      resolution: number;
    };
  };
}

export type JobStatus = JobStatusSucceeded | JobStatusPending;

export interface DiarizePayload {
  url: string;
  confidence: boolean;
}
