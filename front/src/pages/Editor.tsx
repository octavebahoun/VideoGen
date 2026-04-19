import { Sparkles, Loader2, AlertCircle, Play, RotateCcw, SplitSquareHorizontal, FileCode } from 'lucide-react'
import type { Slide, GenerationConfig } from '../../../shared/types'
import SlidePlayer from '../components/SlidePlayer'

const PLACEHOLDER = `# Module 01 : Introduction aux Motion Graphics

## Objectifs pédagogiques
- Comprendre les principes fondamentaux du **design temporel**
- Identifier les 12 principes de l'animation
- Maîtriser l'architecture de VideoGen v2

---

### L'Architecture
Les motion graphics ne se limitent pas à déplacer des pixels ; c'est la réponse émotionnelle au mouvement.

1. **Harmonie spatiale** : Comment les objets s'organisent dans l'espace 3D
2. **Vélocité des keyframes** : Les maths derrière la sensation
3. **Le parcours utilisateur** : Guider le regard

> « L'animation peut expliquer tout ce que l'esprit humain peut concevoir. » — Walt Disney

---

## Spécifications techniques
- Format : 16:9
- Style : Minimalisme Blueprint
- Palette principale : #85adff, #070e1d`

interface Props {
  markdown: string
  slides: Slide[] | null
  config: GenerationConfig
  loading: boolean
  error: string | null
  onMarkdownChange: (v: string) => void
  onGenerate: () => void
  onUpdateSlide: (id: number, updates: Partial<Slide>) => void
  onReset: () => void
}

export default function EditorPage({
  markdown, slides, config, loading, error,
  onMarkdownChange, onGenerate, onUpdateSlide, onReset
}: Props) {

  return (
    <div className="h-full flex overflow-hidden" style={{ background: '#070e1d' }}>

      {/* ── GAUCHE : ÉDITEUR MARKDOWN ── */}
      <div className="flex flex-col flex-1 min-w-0" style={{ borderRight: '1px solid rgba(133,173,255,0.08)' }}>

        {/* Barre d'onglets */}
        <div
          className="flex items-center justify-between px-4 flex-shrink-0"
          style={{ height: 40, borderBottom: '1px solid rgba(133,173,255,0.08)', background: '#0a1422' }}
        >
          <div className="flex items-center gap-1">
            <div className="bp-tab active flex items-center gap-1.5">
              <FileCode size={12} /> module.md
            </div>
          </div>
          <div className="flex items-center gap-3">
            {markdown && (
              <button
                onClick={() => onMarkdownChange('')}
                className="font-mono text-[10px] uppercase tracking-wider transition-colors"
                style={{ color: '#f87171' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fca5a5'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#f87171'}
              >
                Vider
              </button>
            )}
            <button
              onClick={() => onMarkdownChange(PLACEHOLDER)}
              className="font-mono text-[10px] uppercase tracking-wider transition-colors"
              style={{ color: '#4a6490' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#85adff'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#4a6490'}
            >
              Charger modèle
            </button>
          </div>
        </div>

        {/* Zone de texte */}
        <div className="flex-1 relative overflow-hidden">
          {/* Numéros de lignes */}
          <div className="absolute left-0 top-0 bottom-0 w-10 select-none pointer-events-none flex flex-col pt-6 pb-6" style={{ background: '#070e1d', borderRight: '1px solid rgba(133,173,255,0.06)' }}>
            {Array.from({ length: Math.max(markdown.split('\n').length + 5, 20) }).map((_, i) => (
              <div key={i} className="font-mono text-[10px] w-full text-right pr-2" style={{ color: '#1e2f4a', lineHeight: '1.8em' }}>
                {i + 1}
              </div>
            ))}
          </div>

          <textarea
            value={markdown}
            onChange={e => onMarkdownChange(e.target.value)}
            placeholder={PLACEHOLDER}
            className="bp-textarea h-full pl-14"
            style={{ paddingTop: '24px', paddingBottom: '24px' }}
          />
        </div>

        {/* Barre d'action bas */}
        <div
          className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(133,173,255,0.08)', background: '#0a1422' }}
        >
          <span className="font-mono text-[10px]" style={{ color: '#2a3d5c' }}>
            {markdown.length} CAR. · {markdown.trim() ? markdown.trim().split('\n').length : 0} LIGNES
          </span>

          <button
            onClick={onGenerate}
            disabled={loading || !markdown.trim()}
            className="bp-btn-primary"
          >
            {loading ? (
              <><Loader2 size={15} className="animate-spin" /> Traitement…</>
            ) : (
              <><Sparkles size={15} /> Générer les slides</>
            )}
          </button>
        </div>
      </div>

      {/* ── DROITE : PRÉVISUALISATION ── */}
      <div
        className="flex flex-col bg-[#070e1d]"
        style={{ width: 560, flexShrink: 0, borderLeft: '1px solid rgba(133,173,255,0.06)' }}
      >
        {/* En-tête prévisualisation */}
        <div
          className="flex items-center justify-between px-5 flex-shrink-0"
          style={{ height: 40, borderBottom: '1px solid rgba(133,173,255,0.08)', background: '#0a1422' }}
        >
          <div className="flex items-center gap-2">
            <div className="bp-dot-online animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: '#4a6490' }}>
              Aperçu en direct
            </span>
          </div>
          {slides && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors"
              style={{ color: '#4a6490' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#85adff'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#4a6490'}
            >
              <RotateCcw size={11} /> Réinitialiser
            </button>
          )}
        </div>

        {/* Contenu prévisualisation */}
        <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
          {slides ? (
            <div
              className={`w-full ${config.format === '9:16' ? 'max-w-[280px] aspect-[9/16] mx-auto' : 'aspect-video'} rounded-lg overflow-hidden shadow-2xl`}
              style={{ border: '1px solid rgba(133,173,255,0.20)', boxShadow: '0 0 40px rgba(133,173,255,0.08)' }}
            >
              <SlidePlayer
                slides={slides}
                ttsLang={config.ttsLang}
                format={config.format}
                onUpdateSlide={onUpdateSlide}
              />
            </div>
          ) : (
            <div className="text-center max-w-xs flex flex-col items-center gap-5">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{
                  border: '1px dashed rgba(133,173,255,0.20)',
                  background: 'rgba(133,173,255,0.03)',
                  color: '#2a3d5c'
                }}
              >
                <Play size={36} style={{ marginLeft: 4 }} />
              </div>
              <div>
                <h3 className="font-bold text-base mb-1" style={{ color: '#c8d8f5' }}>Prêt à générer ?</h3>
                <p className="font-mono text-[11px] leading-relaxed" style={{ color: '#4a6490' }}>
                  Collez un script Markdown à gauche,<br />
                  puis cliquez sur <span style={{ color: '#85adff' }}>Générer les slides</span>.
                </p>
              </div>

              {error && (
                <div
                  className="w-full rounded-lg px-4 py-3 flex items-start gap-3"
                  style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.20)', color: '#f87171' }}
                >
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <p className="font-mono text-[11px] text-left">{error}</p>
                </div>
              )}

              <button
                onClick={onGenerate}
                disabled={loading || !markdown.trim()}
                className="bp-btn-primary w-full justify-center"
              >
                {loading ? (
                  <><Loader2 size={15} className="animate-spin" /> Traitement…</>
                ) : (
                  <><Sparkles size={15} /> Générer les slides</>
                )}
              </button>

              <div className="flex items-center gap-2 opacity-50">
                <SplitSquareHorizontal size={12} style={{ color: '#4a6490' }} />
                <span className="font-mono text-[9px]" style={{ color: '#4a6490' }}>MODE VUE FRACTIONNÉE</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
