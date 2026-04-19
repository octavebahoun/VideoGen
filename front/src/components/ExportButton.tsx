// front/src/components/ExportButton.tsx
import { Film, Loader2, Download, AlertCircle, X } from 'lucide-react'
import type { Slide } from '../../../shared/types'
import { useRender } from '../hooks/useRender'

interface Props {
  slides: Slide[]
  ttsLang: string
  format: string
}

export default function ExportButton({ slides, ttsLang, format }: Props) {
  const { state, startRender, downloadVideo, reset } = useRender()

  const isIdle = state.status === 'idle'
  const isRunning = ['pending', 'generating_audio', 'rendering'].includes(state.status)
  const isDone = state.status === 'done'
  const isError = state.status === 'error'

  const statusLabels: Record<string, string> = {
    pending: 'En attente…',
    generating_audio: 'Génération audio…',
    rendering: 'Rendu vidéo…',
    done: 'Vidéo prête !',
    error: 'Erreur',
  }

  return (
    <div className="flex flex-col gap-3">

      {/* ── Bouton principal ─────────────────────────────────────────── */}
      {isIdle && (
        <button
          onClick={() => startRender(slides, ttsLang, format)}
          className="bp-btn-ghost"
          style={{ fontSize: 11 }}
          title="Exporter en .mp4 via Remotion (nécessite le renderer)"
        >
          <Film size={14} />
          Export
        </button>
      )}

      {/* ── Progress ─────────────────────────────────────────────────── */}
      {isRunning && (
        <div
          className="rounded-lg p-3 flex flex-col gap-2"
          style={{ background: '#0d1929', border: '1px solid rgba(133,173,255,0.15)', width: 200 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: '#85adff' }}>
              {statusLabels[state.status]}
            </span>
            <span className="font-mono text-[9px]" style={{ color: '#4a6490' }}>
              {state.progress}%
            </span>
          </div>
          <div className="bp-progress-bar">
            <div className="bp-progress-fill" style={{ width: `${state.progress}%` }} />
          </div>
          <div className="flex items-center gap-1.5">
            <Loader2 size={10} className="animate-spin" style={{ color: '#85adff' }} />
            <span className="font-mono text-[9px]" style={{ color: '#4a6490' }}>rendering…</span>
          </div>
        </div>
      )}

      {/* ── Succès ───────────────────────────────────────────────────── */}
      {isDone && state.jobId && (
        <div className="flex items-center gap-1">
          <button
            onClick={() => downloadVideo(state.jobId!)}
            className="bp-btn-ghost"
            style={{ fontSize: 11, borderColor: 'rgba(74,222,128,0.3)', color: '#4ade80' }}
          >
            <Download size={12} />
            Download
          </button>
          <button
            onClick={reset}
            className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: '#4a6490' }}
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* ── Erreur ───────────────────────────────────────────────────── */}
      {isError && (
        <div className="rounded-lg p-2" style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.20)' }}>
          <div className="flex items-center gap-1.5 mb-1">
            <AlertCircle size={11} style={{ color: '#f87171' }} />
            <span className="font-mono text-[9px]" style={{ color: '#f87171' }}>RENDER ERROR</span>
          </div>
          <button
            onClick={reset}
            className="font-mono text-[9px] uppercase tracking-wider transition-colors"
            style={{ color: '#4a6490' }}
          >
            Retry →
          </button>
        </div>
      )}


    </div>
  )
}
