import * as Icons from 'lucide-react'
import type { Slide as SlideType } from '../../../shared/types'

function LucideIcon({ name, size = 32, className = '', style = {} }: { name: string; size?: number; className?: string; style?: React.CSSProperties }) {
  const IconComp = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>>)[name]
  if (!IconComp) return <Icons.Shapes size={size} className={className} style={style} />
  return <IconComp size={size} className={className} style={style} />
}

const PALETTES: Record<string, { bg: string; badge: string; accent: string; border: string; highlight: string }> = {
  yellow: {
    bg: '#121212',
    badge: 'rgba(253, 224, 71, 0.1)',
    accent: '#fde047',
    border: 'rgba(253, 224, 71, 0.4)',
    highlight: 'linear-gradient(90deg, #ca8a04, #fef08a)'
  },
  blue: {
    bg: '#0a0a0a',
    badge: 'rgba(59, 130, 246, 0.1)',
    accent: '#60a5fa',
    border: 'rgba(59, 130, 246, 0.4)',
    highlight: 'linear-gradient(90deg, #2563eb, #93c5fd)'
  },
  pink: {
    bg: '#110F11',
    badge: 'rgba(236, 72, 153, 0.1)',
    accent: '#f472b6',
    border: 'rgba(236, 72, 153, 0.4)',
    highlight: 'linear-gradient(90deg, #db2777, #fbcfe8)'
  },
  green: {
    bg: '#0d130f',
    badge: 'rgba(34, 197, 94, 0.1)',
    accent: '#4ade80',
    border: 'rgba(34, 197, 94, 0.4)',
    highlight: 'linear-gradient(90deg, #16a34a, #bbf7d0)'
  },
}

function highlightText(text: string, highlight?: string, palHighlight?: string) {
  if (!highlight || !text.includes(highlight)) return <span>{text}</span>
  const parts = text.split(highlight)
  return (
    <>
      {parts[0]}
      <span className="font-semibold" style={{ background: palHighlight, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        {highlight}
      </span>
      {parts.slice(1).join(highlight)}
    </>
  )
}

function EditableText({ value, onChange, className, style, Component = 'span' }: any) {
  return (
    <Component
      contentEditable
      suppressContentEditableWarning
      onBlur={(e: any) => onChange(e.currentTarget.textContent)}
      className={`${className} outline-none border border-transparent hover:bg-white/5 focus:bg-white/10 transition-colors cursor-text rounded-md px-1 -mx-1`}
      style={style}
    >
      {value}
    </Component>
  )
}

interface SlideProps {
  slide: SlideType
  index: number
  total: number
  onUpdate?: (updates: Partial<SlideType>) => void
}

export default function Slide({ slide, index, total, onUpdate }: SlideProps) {
  const pal = PALETTES[slide.couleur ?? 'blue']

  return (
    <div style={{ backgroundColor: pal.bg }} className={`w-full h-full flex flex-col items-center justify-center bg-dot-dark relative overflow-hidden p-12 font-sans selection:bg-white/20 group`}>
      {renderContent(slide, pal, onUpdate)}

      <div className="absolute bottom-6 right-8 text-xs font-mono font-medium text-slate-500 tracking-widest">
        {String(index + 1).padStart(2, '0')} <span className="text-slate-700">/</span> {String(total).padStart(2, '0')}
      </div>

      {/* Editor Toolbar (Color switch) */}
      {onUpdate && (
        <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl">
          {Object.entries(PALETTES).map(([k, p]) => (
            <button
              key={k}
              onClick={() => onUpdate({ couleur: k as any })}
              className="w-6 h-6 rounded-full transition-all hover:scale-110 border border-white/20"
              style={{ backgroundColor: p.accent, boxShadow: slide.couleur === k ? `0 0 15px ${p.accent}` : 'none' }}
              title={`Theme ${k}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function renderContent(slide: SlideType, pal: any, onUpdate?: (updates: Partial<SlideType>) => void) {
  switch (slide.type) {
    case 'title':
      return (
        <div className="flex flex-col items-center text-center">
          <div className="anim-fade-in inline-flex items-center justify-center p-6 rounded-3xl mb-10 shadow-2xl backdrop-blur-md" style={{ backgroundColor: pal.badge, border: `1px solid ${pal.border}` }}>
            <LucideIcon name={slide.icone ?? 'Zap'} size={56} style={{ color: pal.accent, filter: `drop-shadow(0 0 12px ${pal.accent})` }} />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white leading-tight mb-6 tracking-tight">
             <EditableText Component="span" value={slide.titre} onChange={(v: string) => onUpdate?.({ titre: v })} style={{ background: pal.highlight, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
          </h1>
          {slide.soustitre && (
             <EditableText Component="p" className="text-xl font-medium text-slate-400 max-w-2xl" value={slide.soustitre} onChange={(v: string) => onUpdate?.({ soustitre: v })} />
          )}
        </div>
      )

    case 'concept':
      return (
        <div className="w-full flex flex-col justify-center max-w-4xl mx-auto">
          <div className="flex items-center gap-5 mb-10 anim-slide-right">
            <div className="p-4 rounded-2xl flex-shrink-0 shadow-lg backdrop-blur-sm" style={{ backgroundColor: pal.badge, border: `1px solid ${pal.border}` }}>
              <LucideIcon name={slide.icone ?? 'Lightbulb'} size={32} style={{ color: pal.accent }} />
            </div>
            <EditableText Component="h2" className="text-4xl font-display font-bold text-white tracking-tight" value={slide.titre} onChange={(v: string) => onUpdate?.({ titre: v })} />
          </div>
          <div className="anim-up rounded-3xl p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-xl" style={{ backgroundColor: pal.badge, border: `1px solid ${pal.border}` }}>
            {onUpdate ? (
               <EditableText Component="p" className="text-2xl font-medium text-slate-200 leading-relaxed" value={slide.texte} onChange={(v: string) => onUpdate?.({ texte: v })} />
            ) : (
              <p className="text-2xl font-medium text-slate-200 leading-relaxed">
                {highlightText(slide.texte, slide.highlight, pal.highlight)}
              </p>
            )}
          </div>
        </div>
      )

    case 'list':
    case 'recap':
      const listItems = slide.type === 'list' ? slide.items : slide.points
      return (
        <div className="w-full flex flex-col justify-center max-w-4xl mx-auto">
          <div className="flex items-center gap-5 mb-10 anim-slide-right">
            <div className="p-4 rounded-2xl shadow-lg backdrop-blur-sm" style={{ backgroundColor: pal.badge, border: `1px solid ${pal.border}` }}>
              <LucideIcon name={slide.icone ?? 'CheckCircle'} size={32} style={{ color: pal.accent }} />
            </div>
             <EditableText Component="h2" className="text-4xl font-display font-bold text-white tracking-tight" value={slide.titre} onChange={(v: string) => onUpdate?.({ titre: v })} />
          </div>
          <ul className="flex flex-col gap-5">
            {listItems.map((item, i) => (
              <li key={i} className="anim-up flex items-center gap-5" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ color: pal.accent, filter: `drop-shadow(0 0 8px ${pal.accent})` }}>
                  <Icons.Plus size={24} className="flex-shrink-0" />
                </div>
                <EditableText Component="span" className="font-medium text-xl text-slate-300 px-6 py-4 rounded-2xl flex-1 shadow-inner backdrop-blur-sm" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }} value={item} onChange={(v: string) => {
                  const newI = [...listItems]; newI[i] = v;
                  onUpdate?.(slide.type === 'list' ? { items: newI } as Partial<SlideType> : { points: newI } as Partial<SlideType>)
                }} />
              </li>
            ))}
          </ul>
        </div>
      )

    case 'schema':
      return (
        <div className="w-full flex flex-col justify-center max-w-4xl mx-auto">
          <EditableText Component="h2" className="text-4xl font-display font-bold text-white mb-12 tracking-tight flex items-center gap-4" value={slide.titre} onChange={(v: string) => onUpdate?.({ titre: v })} />
          <div className="flex flex-col gap-6 relative before:absolute before:inset-y-4 before:left-[27px] before:w-[2px] before:bg-white/10">
            {slide.etapes.map((etape, i) => (
               <div key={i} className="anim-up flex items-center gap-8 relative z-10" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center font-display font-bold text-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]" style={{ backgroundColor: pal.badge, border: `2px solid ${pal.accent}`, color: pal.accent }}>{i + 1}</div>
                <div className="flex-1 rounded-2xl px-6 py-5 shadow-lg backdrop-blur-md" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                   <EditableText Component="span" className="font-medium text-xl text-slate-200 block" value={etape} onChange={(v: string) => {
                     const newE = [...slide.etapes]; newE[i] = v; onUpdate?.({ etapes: newE });
                   }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'quote':
      return (
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          <Icons.Quote size={64} style={{ color: pal.accent, filter: `drop-shadow(0 0 15px ${pal.accent})` }} className="opacity-80 mb-8 anim-pop" />
          <EditableText Component="blockquote" className="anim-up text-3xl font-display font-medium text-white leading-relaxed p-12 rounded-3xl shadow-2xl backdrop-blur-xl" style={{ backgroundColor: pal.badge, border: `1px solid ${pal.border}` }} value={slide.citation} onChange={(v: string) => onUpdate?.({ citation: v })} />
          {slide.auteur && (
            <EditableText Component="p" className="mt-8 font-sans font-medium text-lg text-slate-400 tracking-wide uppercase" value={slide.auteur} onChange={(v: string) => onUpdate?.({ auteur: v })} />
          )}
        </div>
      )

    default:
      return null
  }
}
