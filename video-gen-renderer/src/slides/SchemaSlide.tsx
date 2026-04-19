// src/slides/SchemaSlide.tsx
import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion'
import type { SchemaSlide as SchemaSlideType } from '../../../shared/types'
import { getPalette, DOT_BG, DOT_SIZE, FONTS } from '../design'
import { useFadeUp, useFade, staggerDelay } from '../animations'
import { getEmoji } from './TitleSlide'

interface Props {
  slide: SchemaSlideType
  index: number
  total: number
}

// Composant pour une étape avec son propre stagger
function EtapeItem({
  etape,
  i,
  isLast,
  pal,
}: {
  etape: string
  i: number
  isLast: boolean
  pal: ReturnType<typeof getPalette>
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const delay = staggerDelay(i, 15, 10)

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 180 },
  })

  const itemStyle = {
    opacity:   interpolate(progress, [0, 1], [0, 1]),
    transform: `translateX(${interpolate(progress, [0, 1], [-40, 0])}px)`,
  }

  const numStyle = {
    opacity:   interpolate(progress, [0, 1], [0, 1]),
    transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])})`,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        ...itemStyle,
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        position: 'relative',
      }}>
        {/* Numéro avec Neon */}
        <div style={{
          ...numStyle,
          backgroundColor: pal.badge,
          borderRadius: '50%',
          border: `2px solid ${pal.accent}`,
          width: 60, height: 60,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          fontWeight: 900,
          color: pal.accent,
          zIndex: 2,
          boxShadow: `0 0 15px ${pal.border}`,
          textShadow: `0 0 10px ${pal.accent}`,
        }}>
          {i + 1}
        </div>

        {/* Contenu : Glassmorphism */}
        <div style={{
          flex: 1,
          backgroundColor: 'rgba(255,255,255,0.03)',
          borderRadius: 24,
          border: `1px solid rgba(255,255,255,0.1)`,
          padding: '20px 32px',
          boxShadow: `0 8px 32px 0 rgba(0,0,0,0.2)`,
          backdropFilter: 'blur(10px)',
          zIndex: 1,
        }}>
          <span style={{
            fontSize: 28,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.95)',
          }}>
            {etape}
          </span>
        </div>
      </div>

      {/* Ligne de connexion verticale (glowy) */}
      {!isLast && (
        <div style={{
          marginLeft: 29, // centré sous le rond de 60px
          width: 2,
          height: 30, // un peu d'espace entre les étapes
          backgroundColor: 'rgba(255,255,255,0.15)',
          boxShadow: `0 0 5px rgba(255,255,255,0.1)`,
        }} />
      )}
    </div>
  )
}

export function SchemaSlide({ slide, index, total }: Props) {
  const pal = getPalette(slide.couleur)

  const iconStyle    = useFadeUp(0)
  const headerStyle  = useFadeUp(5)
  const counterStyle = useFade(40, 15)

  return (
    <AbsoluteFill
      style={{
        backgroundColor: pal.bg,
        backgroundImage: DOT_BG,
        backgroundSize: DOT_SIZE,
        fontFamily: FONTS.black,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '50px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{
          ...headerStyle,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          marginBottom: 50,
        }}>
          <div style={{
            ...iconStyle,
            backgroundColor: pal.badge,
            borderRadius: 20,
            border: `1px solid ${pal.border}`,
            padding: 16,
            fontSize: 32,
            lineHeight: 1,
            flexShrink: 0,
            boxShadow: `0 8px 32px 0 rgba(0,0,0,0.36)`,
            backdropFilter: 'blur(10px)',
          }}>
            <span style={{ filter: `drop-shadow(0 0 12px ${pal.accent})` }}>
              {getEmoji(slide.icone)}
            </span>
          </div>
          <h2 style={{
            fontSize: 48,
            fontWeight: 900,
            color: 'white',
            margin: 0,
            letterSpacing: '-1px',
          }}>
            {slide.titre}
          </h2>
        </div>

        {/* Étapes avec stagger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {slide.etapes.map((etape, i) => (
            <EtapeItem
              key={i}
              etape={etape}
              i={i}
              isLast={i === slide.etapes.length - 1}
              pal={pal}
            />
          ))}
        </div>
      </div>

      {/* Compteur */}
      <div style={{
        ...counterStyle,
        position: 'absolute',
        bottom: 24, right: 32,
        fontSize: 14, fontWeight: 600, fontFamily: FONTS.mono, color: 'rgba(255,255,255,0.4)',
        letterSpacing: '2px',
      }}>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
    </AbsoluteFill>
  )
}
