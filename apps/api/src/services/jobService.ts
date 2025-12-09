import { randomUUID } from 'node:crypto';
import { Job, JobRequest, JobStatus } from '../domain/job';
import { jobStore } from '../store/jobStore';
import { pipelineQueue } from '../workers/pipelineWorker';

const STATUS_SEQUENCE: JobStatus[] = [
  'queued',
  'downloading',
  'analyzing',
  'script_generation',
  'voiceover',
  'rendering',
  'ready',
];

export async function createJob(payload: JobRequest): Promise<Job> {
  const now = new Date().toISOString();
  const job: Job = {
    id: randomUUID(),
    status: 'queued',
    createdAt: now,
    updatedAt: now,
    ...payload,
  };

  jobStore.create(job);
  await pipelineQueue.add('media-pipeline', { jobId: job.id }, { jobId: job.id });
  return job;
}

export function listJobs(): Job[] {
  return jobStore.list();
}

export function getJob(id: string): Job | undefined {
  return jobStore.get(id);
}

export function simulateStatusAdvance(id: string): Job | undefined {
  const job = jobStore.get(id);
  if (!job) return undefined;

  const currentIndex = STATUS_SEQUENCE.indexOf(job.status);
  const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
  if (!nextStatus) return job;

  return jobStore.updateStatus(id, nextStatus);
}
