// src/Video.tsx
// Composition principale : orchestre les slides en séquence
// et attache l'audio gTTS à chaque slide.

import React from 'react'
import { AbsoluteFill, Audio, Sequence } from 'remotion'
import type { VideoProps } from '../../shared/types'
import { SlideRenderer } from './slides'
import { SLIDE_DURATION_FRAMES } from './design'

export function VideoPresentation({ slides }: VideoProps) {
  let currentTime = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#f8fafc' }}>
      {slides.map((slide, i) => {
        const duration = slide.durationInFrames || SLIDE_DURATION_FRAMES;
        const from = currentTime;
        currentTime += duration;

        return (
          <Sequence
            key={slide.id}
            from={from}
            durationInFrames={duration}
            name={`Slide ${i + 1} – ${slide.type}`}
          >
            {/* Slide visuelle */}
            <SlideRenderer slide={slide} index={i} total={slides.length} />

            {/* Audio gTTS (si disponible) */}
            {slide.audioFile && (
              <Audio
                src={slide.audioFile}
                startFrom={0}
              />
            )}
          </Sequence>
        )
      })}
    </AbsoluteFill>
  )
}
