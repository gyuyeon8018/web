import { JobStatusBadge } from './JobStatusBadge';

export interface JobItem {
  id: string;
  productUrl: string;
  marketplace: string;
  coupangProductCode: string;
  targetLanguage: string;
  voiceProfile: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  errorMessage?: string;
  affiliateLink?: string;
}

export function JobCard({ job }: { job: JobItem }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">작업 ID</p>
          <p className="font-mono text-sm text-slate-200">{job.id}</p>
        </div>
        <JobStatusBadge status={job.status} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-300">
        <div>
          <p className="text-xs text-slate-500">상품 URL</p>
          <a href={job.productUrl} target="_blank" rel="noreferrer" className="text-brand underline">
            {job.productUrl}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-slate-500">소스</p>
            <p className="font-medium capitalize text-slate-100">{job.marketplace}</p>
          </div>
          <div>
            <p className="text-slate-500">타깃 언어</p>
            <p className="font-medium text-slate-100">{job.targetLanguage}</p>
          </div>
          <div>
            <p className="text-slate-500">쿠팡 코드</p>
            <p className="font-medium text-slate-100">{job.coupangProductCode}</p>
          </div>
          <div>
            <p className="text-slate-500">보이스 프로필</p>
            <p className="font-medium text-slate-100">{job.voiceProfile}</p>
          </div>
        </div>
      </div>

      {job.affiliateLink && (
        <div className="mt-4 rounded-xl bg-slate-800 p-3 text-xs text-emerald-300">
          <p className="text-slate-400">쿠팡 파트너스 링크</p>
          <a href={job.affiliateLink} target="_blank" rel="noreferrer" className="font-semibold text-emerald-200 underline">
            {job.affiliateLink}
          </a>
        </div>
      )}

      {job.errorMessage && (
        <p className="mt-4 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-200">{job.errorMessage}</p>
      )}
    </div>
  );
}
