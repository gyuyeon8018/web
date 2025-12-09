import { JobForm } from './components/JobForm';
import { JobList } from './components/JobList';
import { listJobs } from '../lib/api';

export default async function HomePage() {
  const jobs = await listJobs();

  return (
    <div className="space-y-8">
      <header className="space-y-3 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-brand">Coupang Partners Studio</p>
        <h1 className="text-3xl font-semibold md:text-4xl">해외 상품 영상 → 한국형 숏폼까지, 한 번에</h1>
        <p className="text-base text-slate-300">
          알리/테무 영상 다운로드, 스크립트 작성, 보이스·자막 합성, 쿠팡 링크 생성까지 자동화합니다.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>최근 작업</span>
            <span>{jobs.length}건</span>
          </div>
          <JobList initialJobs={jobs} />
        </div>
        <div>
          <JobForm />
        </div>
      </section>
    </div>
  );
}
