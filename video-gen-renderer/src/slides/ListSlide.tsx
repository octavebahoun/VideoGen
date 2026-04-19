// src/slides/ListSlide.tsx
import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion'
import type { ListSlide as ListSlideType, RecapSlide as RecapSlideType } from '../../../shared/types'
import { getPalette, DOT_BG, DOT_SIZE, FONTS } from '../design'
import { useFadeUp, useFade, staggerDelay } from '../animations'
import { getEmoji } from './TitleSlide'

interface ListProps {
  slide: ListSlideType
  index: number
  total: number
}

interface RecapProps {
  slide: RecapSlideType
  index: number
  total: number
}

// Item de liste avec animation décalée
function ListItem({
  item,
  i,
  showCheck,
  pal,
}: {
  item: string
  i: number
  showCheck: boolean
  pal: ReturnType<typeof getPalette>
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const delay = staggerDelay(i, 15, 10)

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 160 },
  })

  return (
    <div style={{
      opacity:   interpolate(progress, [0, 1], [0, 1]),
      transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
      display: 'flex',
      alignItems: 'center',
      gap: 20,
    }}>
      {/* Bullet ou check */}
      <div style={{ 
        flexShrink: 0, 
        fontSize: 24, 
        filter: `drop-shadow(0 0 10px ${pal.accent})`,
      }}>
        {showCheck ? '✅' : '✏️'}
      </div>

      <div style={{
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 20,
        border: `1px solid rgba(255,255,255,0.1)`,
        padding: '20px 28px',
        boxShadow: `0 8px 32px 0 rgba(0,0,0,0.2)`,
        backdropFilter: 'blur(8px)',
      }}>
        <span style={{
          fontSize: 28,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.95)',
        }}>
          {item}
        </span>
      </div>
    </div>
  )
}

export function ListSlide({ slide, index, total }: ListProps) {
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
          marginBottom: 40,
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

        {/* Items avec stagger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {slide.items.map((item, i) => (
            <ListItem key={i} item={item} i={i} showCheck={false} pal={pal} />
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

export function RecapSlide({ slide, index, total }: RecapProps) {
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
          marginBottom: 40,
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
            background: pal.highlight, 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
          }}>
            {slide.titre}
          </h2>
        </div>

        {/* Points avec check et stagger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {slide.points.map((point, i) => (
            <ListItem key={i} item={point} i={i} showCheck={true} pal={pal} />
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
