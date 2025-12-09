import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { createJob, getJob, listJobs } from '../services/jobService';

const createJobSchema = z.object({
  productUrl: z.string().url(),
  marketplace: z.enum(['aliexpress', 'temu', 'manual']),
  coupangProductCode: z.string().min(2),
  targetLanguage: z.string().min(2),
  voiceProfile: z.string().default('kr_female_warm'),
  narrationStyle: z.string().optional(),
  notes: z.string().optional(),
});

export async function jobsRoutes(app: FastifyInstance) {
  app.post('/jobs', async (request, reply) => {
    const parsed = createJobSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ message: '잘못된 요청', errors: parsed.error.flatten() });
    }

    const job = await createJob(parsed.data);
    return reply.status(201).send(job);
  });

  app.get('/jobs', async () => listJobs());

  app.get('/jobs/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const job = getJob(id);
    if (!job) {
      return reply.status(404).send({ message: '작업을 찾을 수 없습니다.' });
    }
    return job;
  });
}
