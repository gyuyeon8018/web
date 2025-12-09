import { Job, JobStatus } from '../domain/job';

class JobStore {
  private jobs = new Map<string, Job>();

  create(job: Job): Job {
    this.jobs.set(job.id, job);
    return job;
  }

  list(): Job[] {
    return Array.from(this.jobs.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  get(id: string): Job | undefined {
    return this.jobs.get(id);
  }

  updateStatus(id: string, status: JobStatus, errorMessage?: string): Job | undefined {
    const current = this.jobs.get(id);
    if (!current) return undefined;

    const updated: Job = {
      ...current,
      status,
      updatedAt: new Date().toISOString(),
      errorMessage,
    };
    this.jobs.set(id, updated);
    return updated;
  }
}

export const jobStore = new JobStore();
