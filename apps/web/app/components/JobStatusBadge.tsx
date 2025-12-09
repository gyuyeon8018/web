import { clsx } from 'clsx';

const STATUS_LABEL: Record<string, string> = {
  queued: '대기 중',
  downloading: '다운로드',
  analyzing: '분석',
  script_generation: '스크립트',
  voiceover: '보이스',
  rendering: '렌더링',
  ready: '완료',
  failed: '실패',
};

const STATUS_STYLE: Record<string, string> = {
  queued: 'bg-slate-600 text-slate-100',
  downloading: 'bg-blue-600 text-white',
  analyzing: 'bg-indigo-600 text-white',
  script_generation: 'bg-purple-600 text-white',
  voiceover: 'bg-amber-500 text-black',
  rendering: 'bg-pink-500 text-white',
  ready: 'bg-emerald-500 text-white',
  failed: 'bg-rose-600 text-white',
};

export function JobStatusBadge({ status }: { status: string }) {
  return (
    <span className={clsx('rounded-full px-3 py-1 text-sm font-medium', STATUS_STYLE[status] ?? 'bg-slate-600')}>
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}
