// src/slides/ConceptSlide.tsx
import React from 'react'
import { AbsoluteFill } from 'remotion'
import type { ConceptSlide as ConceptSlideType } from '../../../shared/types'
import { getPalette, DOT_BG, DOT_SIZE, FONTS } from '../design'
import { useFadeUp, useFade } from '../animations'
import { getEmoji } from './TitleSlide'

interface Props {
  slide: ConceptSlideType
  index: number
  total: number
}

export function ConceptSlide({ slide, index, total }: Props) {
  const pal = getPalette(slide.couleur)

  const headerStyle  = useFadeUp(8)
  const boxStyle     = useFadeUp(18)
  const counterStyle = useFade(35, 15)

  function renderText(text: string, highlight?: string) {
    if (!highlight || !text.includes(highlight)) {
      return <span style={{ color: 'rgba(255,255,255,0.9)' }}>{text}</span>
    }
    const parts = text.split(highlight)
    return (
      <>
        {parts[0]}
        <span style={{ 
          background: pal.highlight, 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          fontWeight: 900
        }}>
          {highlight}
        </span>
        {parts.slice(1).join(highlight)}
      </>
    )
  }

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
        padding: '60px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        {/* Header : icône + titre */}
        <div style={{
          ...headerStyle,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          marginBottom: 40,
        }}>
          <div style={{
            backgroundColor: pal.badge,
            borderRadius: 20,
            border: `1px solid ${pal.border}`,
            padding: 20,
            flexShrink: 0,
            fontSize: 40,
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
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
            lineHeight: 1.1,
            letterSpacing: '-1px',
          }}>
            {slide.titre}
          </h2>
        </div>

        {/* Boîte de contenu */}
        <div style={{
          ...boxStyle,
          backgroundColor: pal.badge,
          borderRadius: 32,
          border: `1px solid ${pal.border}`,
          padding: '60px',
          boxShadow: `0 8px 32px 0 rgba(0,0,0,0.36)`,
          backdropFilter: 'blur(20px)',
        }}>
          <p style={{
            fontSize: 36,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.6,
            margin: 0,
          }}>
            {renderText(slide.texte, slide.highlight)}
          </p>
        </div>
      </div>

      {/* Compteur */}
      <div style={{
        ...counterStyle,
        position: 'absolute',
        bottom: 24, right: 32,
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
