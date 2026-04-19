// src/slides/TitleSlide.tsx
import React from 'react'
import { AbsoluteFill } from 'remotion'
import type { TitleSlide as TitleSlideType } from '../../../shared/types'
import { getPalette, DOT_BG, DOT_SIZE, FONTS } from '../design'
import { useFadeUp, useFade, usePop } from '../animations'

interface Props {
  slide: TitleSlideType
  index: number
  total: number
}

export function TitleSlide({ slide, index, total }: Props) {
  const pal = getPalette(slide.couleur)

  // Animations frame-based (Remotion natif)
  const iconStyle    = useFadeUp(0)
  const titleStyle   = useFadeUp(12)
  const subtitleStyle = useFadeUp(22)
  const counterStyle  = useFade(40, 15)

  return (
    <AbsoluteFill
      style={{
        backgroundColor: pal.bg,
        backgroundImage: DOT_BG,
        backgroundSize: DOT_SIZE,
        fontFamily: FONTS.black,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 80,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Icône en pop */}
      <div style={{
        ...iconStyle,
        backgroundColor: pal.badge,
        borderRadius: 24,
        border: `1px solid ${pal.border}`,
        padding: 24,
        marginBottom: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `0 8px 32px 0 rgba(0,0,0,0.36)`,
        backdropFilter: 'blur(10px)',
      }}>
        <span style={{ fontSize: 52, lineHeight: 1, filter: `drop-shadow(0 0 12px ${pal.accent})` }}>
          {getEmoji(slide.icone)}
        </span>
      </div>

      {/* Titre */}
      <div style={{ ...titleStyle, textAlign: 'center', marginBottom: 20 }}>
        <h1 style={{
          fontSize: 72,
          fontWeight: 900,
          color: 'white',
          lineHeight: 1.1,
          margin: 0,
          letterSpacing: '-2px',
          background: pal.highlight,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          {slide.titre}
        </h1>
      </div>

      {/* Sous-titre */}
      {slide.soustitre && (
        <p style={{
          ...subtitleStyle,
          fontSize: 28,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.7)',
          textAlign: 'center',
          maxWidth: 800,
          margin: 0,
        }}>
          {slide.soustitre}
        </p>
      )}

      {/* Compteur */}
      <div style={{
        ...counterStyle,
        position: 'absolute',
        bottom: 24,
        right: 32,
        fontSize: 14,
        fontWeight: 600,
        fontFamily: FONTS.mono,
        color: 'rgba(255,255,255,0.4)',
        letterSpacing: '2px',
      }}>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
    </AbsoluteFill>
  )
}

export function getEmoji(icone?: string): string {
  const map: Record<string, string> = {
    BookOpen: '📖', Globe: '🌐', Network: '🔗', ArrowRight: '→',
    Shield: '🛡️', Code: '💻', Server: '🖥️', Zap: '⚡',
    CheckCircle: '✅', AlertCircle: '⚠️', Users: '👥', Database: '🗄️',
    Star: '⭐', MessageSquare: '💬', Shapes: '🔷', Lock: '🔒',
    Key: '🔑', Cloud: '☁️', Layout: '📐', Film: '🎬',
    Cpu: '🧠', Languages: '🌍', Pencil: '✏️', Quote: '❝',
    Play: '▶️', Package: '📦', Terminal: '💻', Git: '🔀',
    Folder: '📁', File: '📄', Search: '🔍', Settings: '⚙️',
  }
  return map[icone ?? ''] ?? '📋'
}
