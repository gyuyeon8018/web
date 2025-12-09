const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

export interface CreateJobPayload {
  productUrl: string;
  marketplace: string;
  coupangProductCode: string;
  targetLanguage: string;
  voiceProfile: string;
  notes?: string;
}

export async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`API 요청 실패: ${response.status}`);
  }

  return response.json();
}

export async function createJob(payload: CreateJobPayload) {
  return fetchJSON('/jobs', { method: 'POST', body: JSON.stringify(payload) });
}

export async function listJobs() {
  return fetchJSON('/jobs', { method: 'GET' });
}
