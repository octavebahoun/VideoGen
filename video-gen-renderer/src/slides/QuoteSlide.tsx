// src/slides/QuoteSlide.tsx
import React from 'react'
import { AbsoluteFill } from 'remotion'
import type { QuoteSlide as QuoteSlideType } from '../../../shared/types'
import { getPalette, DOT_BG, DOT_SIZE, FONTS } from '../design'
import { useFadeUp, useFade, usePop } from '../animations'

interface Props {
  slide: QuoteSlideType
  index: number
  total: number
}

export function QuoteSlide({ slide, index, total }: Props) {
  const pal = getPalette(slide.couleur)

  const guilleStyle  = usePop(0)
  const quoteStyle   = useFadeUp(12)
  const auteurStyle  = useFadeUp(22)
  const counterStyle = useFade(35, 15)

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
        padding: '60px 100px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
      }}>
        {/* Guillemet décoratif */}
        <div style={{
          ...guilleStyle,
          fontSize: 100,
          color: pal.accent,
          opacity: 0.8,
          lineHeight: 1,
          marginBottom: 32,
          fontStyle: 'italic',
          fontWeight: 900,
          filter: `drop-shadow(0 0 15px ${pal.accent})`,
        }}>
          ❝
        </div>

        {/* Citation */}
        <blockquote style={{
          ...quoteStyle,
          backgroundColor: pal.badge,
          borderRadius: 32,
          border: `1px solid ${pal.border}`,
          padding: '60px 80px',
          margin: 0,
          textAlign: 'center',
          boxShadow: `0 8px 32px 0 rgba(0,0,0,0.36)`,
          backdropFilter: 'blur(20px)',
        }}>
          <p style={{
            fontSize: 40,
            fontWeight: 600,
            color: 'white',
            lineHeight: 1.5,
            margin: 0,
            letterSpacing: '-0.5px',
          }}>
            {slide.citation}
          </p>
        </blockquote>

        {/* Auteur */}
        {slide.auteur && (
          <p style={{
            ...auteurStyle,
            marginTop: 40,
            fontSize: 24,
            fontWeight: 600,
            fontFamily: FONTS.body,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.6)',
          }}>
            {slide.auteur}
          </p>
        )}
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
