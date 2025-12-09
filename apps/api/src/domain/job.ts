export type Marketplace = 'aliexpress' | 'temu' | 'manual';
export type JobStatus =
  | 'queued'
  | 'downloading'
  | 'analyzing'
  | 'script_generation'
  | 'voiceover'
  | 'rendering'
  | 'ready'
  | 'failed';

export interface MediaAsset {
  sourceUrl: string;
  storageKey?: string;
  durationMs?: number;
  format?: string;
}

export interface JobRequest {
  productUrl: string;
  marketplace: Marketplace;
  coupangProductCode: string;
  targetLanguage: string;
  voiceProfile: string;
  narrationStyle?: string;
  notes?: string;
}

export interface Job extends JobRequest {
  id: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  media?: MediaAsset;
  affiliateLink?: string;
  errorMessage?: string;
}
