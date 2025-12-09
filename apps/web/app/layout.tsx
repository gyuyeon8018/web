import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: '커머스 영상 자동화 스튜디오',
  description: 'AI 기반으로 해외 상품 영상을 다운로드하고 한국형 내레이션과 자막을 입힙니다.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="min-h-screen bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
        </div>
      </body>
    </html>
  );
}
