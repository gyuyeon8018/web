"use client";

import useSWR from 'swr';
import { listJobs } from '../../lib/api';
import { JobCard, JobItem } from './JobCard';

const fetcher = () => listJobs();

export function JobList({ initialJobs }: { initialJobs: JobItem[] }) {
  const { data } = useSWR('jobs', fetcher, {
    refreshInterval: 5000,
    fallbackData: initialJobs,
  });

  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
        아직 생성된 작업이 없습니다.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {data.map((job: JobItem) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
