import { useState, useEffect, useRef, useCallback } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Download } from 'lucide-react'
import SlideComponent from './Slide'
import ExportButton from './ExportButton'
import type { Slide } from '../../../shared/types'
import { useTTS } from '../hooks/useTTS'
import { SLIDE_DURATION_MS } from '../config'

interface SlidePlayerProps {
  slides: Slide[]
  ttsLang: string
  format?: string
  onUpdateSlide?: (id: number, updates: Partial<Slide>) => void
}

export default function SlidePlayer({ slides, ttsLang, format = "16:9", onUpdateSlide }: SlidePlayerProps) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [progress, setProgress] = useState(0)
  const [key, setKey] = useState(0)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTimeRef = useRef<number>(0)
  const { speak, stop: stopAudio, download: downloadAudio, loading: ttsLoading } = useTTS(ttsLang)

  const slide = slides[current]

  const next = useCallback(() => {
    setCurrent(c => {
      const nextIdx = (c + 1) % slides.length
      if (nextIdx === 0) setPlaying(false)
      return nextIdx
    })
    setProgress(0)
    setKey(k => k + 1)
  }, [slides.length])

  const prev = () => {
    setCurrent(c => (c - 1 + slides.length) % slides.length)
    setProgress(0)
    setKey(k => k + 1)
  }

  useEffect(() => {
    if (playing) {
      startTimeRef.current = Date.now()
      if (audioEnabled) speak(slide.narration)

      timerRef.current = setInterval(next, SLIDE_DURATION_MS)
      progressRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current
        setProgress(Math.min((elapsed / SLIDE_DURATION_MS) * 100, 100))
      }, 50)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
      if (progressRef.current) clearInterval(progressRef.current)
      stopAudio()
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (progressRef.current) clearInterval(progressRef.current)
    }
  }, [playing, current, slide, audioEnabled, speak, stopAudio, next])

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#0a1422' }}>
      {/* Slide display */}
      <div className="flex-1 relative overflow-hidden" style={{ background: '#070e1d' }}>
        <div key={key} className="w-full h-full">
          <SlideComponent slide={slide} index={current} total={slides.length} onUpdate={(updates) => onUpdateSlide?.(slide.id, updates)} />
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 w-full" style={{ height: '2px', background: 'rgba(133,173,255,0.10)' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: '#85adff',
              boxShadow: '0 0 8px rgba(133,173,255,0.7)',
              transition: 'width 75ms linear',
            }}
          />
        </div>

        {/* Slide counter badge */}
        <div
          className="absolute top-3 right-3 font-mono text-[9px] px-2 py-0.5 rounded"
          style={{ background: 'rgba(7,14,29,0.8)', border: '1px solid rgba(133,173,255,0.15)', color: '#4a6490' }}
        >
          {current + 1} / {slides.length}
        </div>
      </div>

      {/* Controls */}
      <div
        className="flex-shrink-0 px-4 py-3 flex items-center justify-between gap-3"
        style={{ borderTop: '1px solid rgba(133,173,255,0.10)' }}
      >
        {/* Playback */}
        <div className="flex items-center gap-1">
          <button
            onClick={prev}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: '#4a6490' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#85adff'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#4a6490'}
          >
            <SkipBack size={16} />
          </button>

          <button
            onClick={() => setPlaying(!playing)}
            className="w-9 h-9 flex items-center justify-center rounded-lg transition-all active:scale-95"
            style={{ background: '#85adff', color: '#070e1d', boxShadow: playing ? '0 0 12px rgba(133,173,255,0.4)' : 'none' }}
          >
            {playing
              ? <Pause size={16} fill="#070e1d" />
              : <Play size={16} fill="#070e1d" style={{ marginLeft: 2 }} />
            }
          </button>

          <button
            onClick={next}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: '#4a6490' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#85adff'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#4a6490'}
          >
            <SkipForward size={16} />
          </button>
        </div>

        {/* Centre : type de slide + statut TTS */}
        <div className="font-mono text-[9px] uppercase tracking-wider" style={{ color: '#2a3d5c' }}>
          <span style={{ color: '#4a6490' }}>{slide.type}</span>
          {' · '}
          <span style={{ color: ttsLoading ? '#85adff' : '#2a3d5c' }}>
            {ttsLoading ? 'tts…' : 'prêt'}
          </span>
        </div>

        {/* Right: audio + export */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
            style={{ background: audioEnabled ? 'rgba(133,173,255,0.10)' : 'transparent', color: audioEnabled ? '#85adff' : '#4a6490' }}
          >
            {audioEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            onClick={() => downloadAudio(slide.narration ?? '')}
            disabled={ttsLoading}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: '#4a6490' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#85adff'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#4a6490'}
          >
            <Download size={15} />
          </button>

          <ExportButton slides={slides} ttsLang={ttsLang} format={format} />
        </div>
      </div>
    </div>
  )
}
