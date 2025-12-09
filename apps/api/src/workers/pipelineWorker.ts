import type { JobStatus } from '../domain/job';
import { jobStore } from '../store/jobStore';
import { logger } from '../lib/logger';

const STATUS_STEPS: JobStatus[] = [
  'downloading',
  'analyzing',
  'script_generation',
  'voiceover',
  'rendering',
  'ready',
];

type QueueLike = {
  add: (name: string, data: Record<string, unknown>, opts?: Record<string, unknown>) => Promise<void>;
};

class InMemoryQueue implements QueueLike {
  async add(_name: string, data: Record<string, unknown>): Promise<void> {
    const jobId = data.jobId as string;
    simulatePipeline(jobId).catch((err) => {
      logger.error({ jobId, err }, '시뮬레이션 파이프라인 실패');
      jobStore.updateStatus(jobId, 'failed', err.message);
    });
  }
}

export const pipelineQueue: QueueLike = new InMemoryQueue();

async function simulatePipeline(jobId: string) {
  logger.info({ jobId }, '인메모리 파이프라인 시작');
  for (const status of STATUS_STEPS) {
    await delay(1500);
    jobStore.updateStatus(jobId, status);
    logger.info({ jobId, status }, '상태 업데이트');
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
