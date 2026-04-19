// src/server/jobStore.ts
// Stockage en mémoire des jobs de rendu.
// En prod on utiliserait Redis, mais pour un usage local c'est suffisant.

export type JobStatus = 'pending' | 'generating_audio' | 'rendering' | 'done' | 'error'

export interface RenderJob {
  id: string
  status: JobStatus
  progress: number          // 0–100
  message: string           // message lisible pour le frontend
  outputPath?: string       // chemin du .mp4 final
  error?: string
  createdAt: number
}

const jobs = new Map<string, RenderJob>()

export const jobStore = {
  create(id: string): RenderJob {
    const job: RenderJob = {
      id,
      status: 'pending',
      progress: 0,
      message: 'Job créé, en attente de démarrage...',
      createdAt: Date.now(),
    }
    jobs.set(id, job)
    return job
  },

  get(id: string): RenderJob | undefined {
    return jobs.get(id)
  },

  update(id: string, patch: Partial<RenderJob>) {
    const job = jobs.get(id)
    if (!job) return
    Object.assign(job, patch)
    jobs.set(id, job)
  },

  // Nettoyage des jobs de plus de 2h
  cleanup() {
    const TWO_HOURS = 2 * 60 * 60 * 1000
    const now = Date.now()
    for (const [id, job] of jobs.entries()) {
      if (now - job.createdAt > TWO_HOURS) {
        jobs.delete(id)
      }
    }
  },
}
