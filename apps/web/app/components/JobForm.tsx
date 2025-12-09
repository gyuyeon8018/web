"use client";

import { FormEvent, useState } from 'react';
import useSWRMutation from 'swr/mutation';
import { useSWRConfig } from 'swr';
import { createJob } from '../../lib/api';

const MARKETPLACE_OPTIONS = [
  { value: 'aliexpress', label: '알리익스프레스' },
  { value: 'temu', label: '테무' },
  { value: 'manual', label: '직접 업로드' },
];

export function JobForm() {
  const [productUrl, setProductUrl] = useState('');
  const [coupangProductCode, setCoupangProductCode] = useState('');
  const [notes, setNotes] = useState('');
  const [voiceProfile, setVoiceProfile] = useState('kr_female_warm');
  const [targetLanguage, setTargetLanguage] = useState('ko');
  const [marketplace, setMarketplace] = useState('aliexpress');

  const { mutate } = useSWRConfig();
  const { trigger, isMutating, error } = useSWRMutation('createJob', async () => {
    await createJob({
      productUrl,
      marketplace,
      coupangProductCode,
      targetLanguage,
      voiceProfile,
      notes,
    });
    await mutate('jobs');
    resetForm();
  });

  function resetForm() {
    setProductUrl('');
    setCoupangProductCode('');
    setNotes('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await trigger();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-100">
      <div>
        <label className="mb-1 block text-xs text-slate-400">상품 URL</label>
        <input
          type="url"
          required
          value={productUrl}
          onChange={(e) => setProductUrl(e.target.value)}
          placeholder="https://www.aliexpress.com/item/..."
          className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-100 focus:border-brand focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-slate-400">소스 마켓</label>
          <select
            value={marketplace}
            onChange={(e) => setMarketplace(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3"
          >
            {MARKETPLACE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">타깃 언어</label>
          <input
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-slate-400">쿠팡 상품 코드</label>
          <input
            value={coupangProductCode}
            onChange={(e) => setCoupangProductCode(e.target.value)}
            placeholder="상품 ID 혹은 키워드"
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">보이스 프로필</label>
          <input
            value={voiceProfile}
            onChange={(e) => setVoiceProfile(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-slate-400">추가 요청</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3"
          placeholder="예: CTA에 배송비 무료 강조"
        />
      </div>

      {error && <p className="text-sm text-rose-300">작업 생성 중 오류가 발생했습니다.</p>}

      <button
        type="submit"
        disabled={isMutating}
        className="w-full rounded-xl bg-brand py-3 text-base font-semibold text-white transition hover:bg-brand/90"
      >
        {isMutating ? '작업 생성 중...' : 'AI 작업 생성하기'}
      </button>
    </form>
  );
}
