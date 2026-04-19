import { Film, FileEdit, Video, Settings, TrendingUp, Clock, Zap, ArrowRight } from 'lucide-react'
import type { Slide, GenerationConfig } from '../../../shared/types'

interface Props {
  slides: Slide[] | null
  markdown: string
  config: GenerationConfig
  onGoEditor: () => void
  onGoSettings: () => void
  onGoExport: () => void
}

const TYPES_LABELS: Record<string, string> = {
  title: 'Slide titre',
  concept: 'Concept',
  schema: 'Schéma',
  list: 'Liste',
  quote: 'Citation',
  recap: 'Récapitulatif',
}

export default function DashboardPage({ slides, markdown, config, onGoEditor, onGoSettings, onGoExport }: Props) {
  const slideCount = slides?.length ?? 0
  const wordCount = markdown.trim() ? markdown.trim().split(/\s+/).length : 0
  const estDuration = slideCount * 10

  const typeDistribution = slides
    ? slides.reduce((acc, s) => {
        acc[s.type] = (acc[s.type] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    : {}

  return (
    <div className="h-full overflow-y-auto" style={{ background: '#070e1d' }}>

      {/* En-tête */}
      <div className="bp-page-header">
        <h1 className="bp-page-title">Tableau de bord</h1>
        <p className="bp-page-subtitle">// VUE D'ENSEMBLE — VideoGen v2 Architecte Animé</p>
      </div>

      <div className="p-8 flex flex-col gap-8">

        {/* ── CARTES KPI ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Film size={20} style={{ color: '#85adff' }} />,
              label: 'Slides générées',
              value: slideCount,
              sub: slideCount > 0 ? `~${estDuration}s de vidéo` : 'Aucune slide',
              accent: true,
            },
            {
              icon: <FileEdit size={20} style={{ color: '#85adff' }} />,
              label: 'Mots dans le script',
              value: wordCount,
              sub: wordCount > 0 ? `${markdown.length} caractères` : 'Éditeur vide',
              accent: false,
            },
            {
              icon: <Clock size={20} style={{ color: '#85adff' }} />,
              label: 'Durée estimée',
              value: estDuration > 0 ? `${Math.floor(estDuration / 60)}m ${estDuration % 60}s` : '—',
              sub: '10s par slide',
              accent: false,
            },
            {
              icon: <Zap size={20} style={{ color: '#85adff' }} />,
              label: 'Statut API',
              value: config.apiKey ? 'Active' : 'Sans clé',
              sub: config.model?.split('/').pop()?.slice(0, 18) ?? '—',
              accent: !!config.apiKey,
            },
          ].map((kpi, i) => (
            <div key={i} className="bp-card flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(133,173,255,0.08)', border: '1px solid rgba(133,173,255,0.15)' }}
                >
                  {kpi.icon}
                </div>
                {kpi.accent && <div className="bp-dot-online animate-pulse" />}
              </div>
              <div>
                <div
                  className="text-2xl font-bold font-mono"
                  style={{ color: kpi.accent ? '#85adff' : '#c8d8f5' }}
                >
                  {kpi.value}
                </div>
                <div className="bp-label mt-1">{kpi.label}</div>
                <div className="font-mono text-[10px]" style={{ color: '#2a3d5c' }}>{kpi.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── DEUX COLONNES ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Actions rapides */}
          <div className="bp-panel p-6 flex flex-col gap-3">
            <h2 className="bp-label text-sm" style={{ color: '#85adff' }}>
              <TrendingUp size={14} /> Actions rapides
            </h2>
            <div className="flex flex-col gap-2 mt-2">
              {[
                { label: 'Ouvrir l\'éditeur',    desc: 'Rédiger et générer des slides depuis du Markdown', onClick: onGoEditor,   icon: <FileEdit size={16} /> },
                { label: 'Exporter en MP4',       desc: 'Rendre la vidéo finale avec narration',           onClick: onGoExport,   icon: <Video size={16} /> },
                { label: 'Configurer l\'API',     desc: 'Renseigner la clé OpenRouter et le modèle',       onClick: onGoSettings, icon: <Settings size={16} /> },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={action.onClick}
                  className="flex items-center gap-4 p-4 rounded-lg text-left transition-all group"
                  style={{ border: '1px solid rgba(133,173,255,0.08)', background: 'rgba(133,173,255,0.02)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(133,173,255,0.25)'; (e.currentTarget as HTMLElement).style.background = 'rgba(133,173,255,0.06)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(133,173,255,0.08)'; (e.currentTarget as HTMLElement).style.background = 'rgba(133,173,255,0.02)' }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(133,173,255,0.10)', color: '#85adff' }}
                  >
                    {action.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm" style={{ color: '#c8d8f5' }}>{action.label}</div>
                    <div className="font-mono text-[10px] mt-0.5" style={{ color: '#4a6490' }}>{action.desc}</div>
                  </div>
                  <ArrowRight size={14} style={{ color: '#4a6490' }} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Composition des slides */}
          <div className="bp-panel p-6 flex flex-col gap-3">
            <h2 className="bp-label text-sm" style={{ color: '#85adff' }}>
              <Film size={14} /> Composition des slides
            </h2>
            {slideCount === 0 ? (
              <div className="flex flex-col items-center justify-center flex-1 py-8 gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ border: '1px dashed rgba(133,173,255,0.20)', color: '#2a3d5c' }}
                >
                  <Film size={22} />
                </div>
                <p className="font-mono text-xs text-center" style={{ color: '#2a3d5c' }}>
                  Aucune slide générée.<br />Ouvrez l'éditeur pour commencer.
                </p>
                <button className="bp-btn-ghost text-xs mt-2" onClick={onGoEditor}>
                  Ouvrir l'éditeur →
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-2">
                {Object.entries(typeDistribution).map(([type, count]) => {
                  const pct = Math.round((count / slideCount) * 100)
                  return (
                    <div key={type} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px]" style={{ color: '#c8d8f5' }}>
                          {TYPES_LABELS[type] ?? type}
                        </span>
                        <span className="font-mono text-[10px]" style={{ color: '#85adff' }}>
                          {count} · {pct}%
                        </span>
                      </div>
                      <div className="bp-progress-bar">
                        <div className="bp-progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── ARCHITECTURE ── */}
        <div className="bp-panel p-6">
          <h2 className="bp-label mb-4" style={{ color: '#85adff' }}>
            <Zap size={14} /> Architecture du système
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Frontend',  tech: 'React + Vite',         port: ':5173', status: 'online' },
              { label: 'Backend',   tech: 'Flask + gTTS',         port: ':5000', status: 'online' },
              { label: 'Rendu',     tech: 'Remotion + Express',   port: ':3001', status: 'online' },
              { label: 'LLM',       tech: 'OpenRouter API',       port: 'cloud', status: config.apiKey ? 'online' : 'offline' },
            ].map((svc, i) => (
              <div
                key={i}
                className="rounded-lg p-4 flex flex-col gap-2"
                style={{ background: '#070e1d', border: '1px solid rgba(133,173,255,0.08)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: '#4a6490' }}>
                    {svc.label}
                  </span>
                  <div className={svc.status === 'online' ? 'bp-dot-online' : 'bp-dot-offline'} />
                </div>
                <div className="font-semibold text-sm" style={{ color: '#c8d8f5' }}>{svc.tech}</div>
                <div
                  className="font-mono text-[10px] rounded px-2 py-0.5 w-fit"
                  style={{ background: 'rgba(133,173,255,0.06)', color: '#85adff' }}
                >
                  {svc.port}
                </div>
              </div>
            ))}
          </div>
          {/* Diagramme de flux */}
          <div
            className="mt-4 rounded-lg p-4 font-mono text-[11px] leading-relaxed"
            style={{ background: '#050c1a', color: '#4a6490', border: '1px solid rgba(133,173,255,0.06)' }}
          >
            <span style={{ color: '#85adff' }}>Markdown</span>
            {' → '}
            <span style={{ color: '#c8d8f5' }}>OpenRouter LLM</span>
            {' → '}
            <span style={{ color: '#c8d8f5' }}>Slides JSON</span>
            {' → '}
            <span style={{ color: '#85adff' }}>Prévisualisation</span>
            {' → '}
            <span style={{ color: '#c8d8f5' }}>Flask gTTS .mp3</span>
            {' → '}
            <span style={{ color: '#85adff' }}>Remotion .mp4</span>
          </div>
        </div>

      </div>
    </div>
  )
}
