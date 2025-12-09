import 'dotenv/config';

const required = ['PORT'];

required.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`[config] 환경 변수 ${key}가 설정되지 않았습니다. 기본값을 사용합니다.`);
  }
});

export const config = {
  port: Number(process.env.PORT) || 4000,
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  storageBucket: process.env.STORAGE_BUCKET || 'video-automation-dev',
  aiModel: process.env.AI_MODEL || 'gpt-4o-mini',
};
