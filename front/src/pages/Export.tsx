import { Film, Download, AlertCircle, Loader2, X, Clock, HardDrive, Layers } from 'lucide-react'
import type { Slide } from '../../../shared/types'
import { useRender } from '../hooks/useRender'

interface Props {
  slides: Slide[] | null
  ttsLang: string
  format: string
}

const STATUS_LABELS: Record<string, string> = {
  idle: 'EN ATTENTE',
  pending: 'DANS LA FILE',
  generating_audio: 'GÉNÉRATION AUDIO',
  rendering: 'RENDU EN COURS',
  done: 'TERMINÉ',
  error: 'ERREUR',
}

export default function ExportPage({ slides, ttsLang, format }: Props) {
  const { state, startRender, downloadVideo, reset } = useRender()

  const isIdle    = state.status === 'idle'
  const isRunning = ['pending', 'generating_audio', 'rendering'].includes(state.status)
  const isDone    = state.status === 'done'
  const isError   = state.status === 'error'
  const slideCount = slides?.length ?? 0
  const estSeconds = slideCount * 10
  const estSize    = `~${Math.round(slideCount * 0.12 * 10) / 10} Mo`

  return (
    <div className="h-full overflow-y-auto" style={{ background: '#070e1d' }}>

      <div className="bp-page-header">
        <h1 className="bp-page-title">Export &amp; Statut</h1>
        <p className="bp-page-subtitle">// FILE DE RENDU — Gestion des cycles de rendu pour vos créations</p>
      </div>

      <div className="p-8 max-w-3xl flex flex-col gap-6">

        {/* ── SPÉCIFICATIONS ── */}
        <div
          className="rounded-lg p-5 grid grid-cols-3 gap-4"
          style={{ border: '1px solid rgba(133,173,255,0.10)', background: '#0d1929' }}
        >
          {[
            { icon: <Layers size={14} />,   label: 'Slides',          value: slideCount > 0 ? `${slideCount} slides` : '—' },
            { icon: <Clock size={14} />,     label: 'Durée estimée',   value: slideCount > 0 ? `${Math.floor(estSeconds / 60)}m ${estSeconds % 60}s` : '—' },
            { icon: <HardDrive size={14} />, label: 'Taille estimée',  value: slideCount > 0 ? estSize : '—' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="bp-label">{item.icon} {item.label}</div>
              <div className="font-mono font-bold text-base" style={{ color: '#c8d8f5' }}>{item.value}</div>
            </div>
          ))}
          <div className="col-span-3 mt-1">
            <div className="bp-label mb-1"><Film size={11} /> Format cible</div>
            <div
              className="font-mono text-[11px] rounded px-3 py-1.5 inline-flex items-center gap-2"
              style={{ background: 'rgba(133,173,255,0.06)', color: '#85adff', border: '1px solid rgba(133,173,255,0.12)' }}
            >
              MP4 · {format === '16:9' ? '1920×1080' : '1080×1920'} · {format} · 30fps · H.264
            </div>
          </div>
        </div>

        {/* ── CARTE DE RENDU ── */}
        <div className="bp-queue-item">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-sm" style={{ color: '#c8d8f5' }}>
                {slideCount > 0 ? `Projet actuel — ${slideCount} slides` : 'Aucune slide chargée'}
              </span>
              <span className="font-mono text-[10px]" style={{ color: '#4a6490' }}>
                Cible : MP4 · {format === '16:9' ? '1920×1080' : '1080×1920'} · 30fps
              </span>
            </div>
            <span className={`bp-badge ${
              isDone ? 'bp-badge-green' :
              isError ? 'bp-badge-red' :
              isRunning ? 'bp-badge-blue' : 'bp-badge-blue'
            }`}>
              {isRunning && <Loader2 size={8} className="animate-spin" />}
              {STATUS_LABELS[state.status]}
            </span>
          </div>

          {/* Barre de progression */}
          {(isRunning || isDone) && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px]" style={{ color: '#85adff' }}>
                  {STATUS_LABELS[state.status]}
                </span>
                <span className="font-mono text-[10px]" style={{ color: '#4a6490' }}>
                  {isDone ? '100' : state.progress}%
                </span>
              </div>
              <div className="bp-progress-bar">
                <div className="bp-progress-fill" style={{ width: `${isDone ? 100 : state.progress}%` }} />
              </div>
              {state.message && (
                <p className="font-mono text-[10px]" style={{ color: '#4a6490' }}>{state.message}</p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            {isIdle && (
              <button
                onClick={() => slides && startRender(slides, ttsLang, format)}
                disabled={!slides || slideCount === 0}
                className="bp-btn-primary"
              >
                <Film size={15} />
                Lancer le rendu
              </button>
            )}

            {isRunning && (
              <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: '#85adff' }}>
                <Loader2 size={13} className="animate-spin" />
                Traitement côté serveur…
              </div>
            )}

            {isDone && state.jobId && (
              <>
                <button onClick={() => downloadVideo(state.jobId!)} className="bp-btn-primary">
                  <Download size={15} />
                  Télécharger le .mp4
                </button>
                <button onClick={reset} className="bp-btn-ghost">
                  <X size={13} />
                  Effacer
                </button>
              </>
            )}

            {isError && (
              <>
                <div
                  className="flex items-start gap-2 rounded-lg px-4 py-3 flex-1"
                  style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.20)', color: '#f87171' }}
                >
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <p className="font-mono text-[10px]">{state.error ?? state.message}</p>
                </div>
                <button onClick={reset} className="bp-btn-ghost" style={{ borderColor: 'rgba(248,113,113,0.3)', color: '#f87171' }}>
                  Réessayer
                </button>
              </>
            )}
          </div>

          {isIdle && (
            <p className="font-mono text-[10px]" style={{ color: '#2a3d5c' }}>
              // Nécessite le Renderer Remotion sur :3001
            </p>
          )}
        </div>

        {/* ── HISTORIQUE ── */}
        <div className="rounded-lg overflow-hidden" style={{ border: '1px solid rgba(133,173,255,0.10)' }}>
          <div
            className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest"
            style={{ background: '#0a1422', color: '#4a6490', borderBottom: '1px solid rgba(133,173,255,0.08)' }}
          >
            Rendus précédents
          </div>
          <div className="flex flex-col divide-y" style={{ background: '#0d1929', borderColor: 'rgba(133,173,255,0.06)' }}>
            {[
              { name: 'Module_01_Final',        status: 'done',  size: '450 Mo',  codec: 'ProRes', ago: 'il y a 2h' },
              { name: 'Brouillon_v2_Compressé', status: 'done',  size: '1,2 Go',  codec: 'H.264',  ago: 'il y a 14min' },
              { name: 'Intro_Test_4K',           status: 'error', size: '—',       codec: '—',      ago: 'Hier' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-4 gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-xs truncate" style={{ color: '#c8d8f5' }}>{item.name}</span>
                  <span className="font-mono text-[10px]" style={{ color: '#4a6490' }}>
                    {item.status === 'done' ? `${item.size} · ${item.codec}` : 'Rendu échoué'}
                  </span>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="font-mono text-[10px]" style={{ color: '#2a3d5c' }}>{item.ago}</span>
                  <span className={`bp-badge ${item.status === 'done' ? 'bp-badge-green' : 'bp-badge-red'}`}>
                    {item.status === 'done' ? 'TERMINÉ' : 'ERREUR'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div
          className="rounded-lg px-5 py-3 font-mono text-[10px]"
          style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)', color: '#fbbf24' }}
        >
          ✍️ Les rendus 4K sont lourds ! Utilisez le mode brouillon (16:9 · 720p) pour itérer rapidement. ~2 min estimées pour 10 slides × 10 sec.
        </div>

      </div>
    </div>
  )
}
