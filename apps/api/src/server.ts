import Fastify from 'fastify';
import cors from '@fastify/cors';
import { config } from './config';
import { jobsRoutes } from './routes/jobs';
import { logger } from './lib/logger';
import './workers/pipelineWorker';

async function bootstrap() {
  const app = Fastify({ logger });
  await app.register(cors, { origin: true });

  app.get('/health', () => ({ status: 'ok' }));
  await app.register(jobsRoutes);

  try {
    await app.listen({ port: config.port, host: '0.0.0.0' });
    logger.info(`API 서버가 ${config.port}번 포트에서 실행 중입니다.`);
  } catch (error) {
    logger.error(error, '서버 실행 실패');
    process.exit(1);
  }
}

bootstrap();
