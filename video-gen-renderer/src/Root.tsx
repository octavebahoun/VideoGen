// src/Root.tsx
import React from 'react'
import { Composition, registerRoot } from 'remotion'
import { VideoPresentation } from './Video'
import type { VideoProps } from '../../shared/types'
import { FPS, WIDTH, HEIGHT, SLIDE_DURATION_FRAMES, getDimensions } from './design'

const DEMO_SLIDES: VideoProps['slides'] = [
  {
    id: 1, type: 'title', titre: 'Comment le Web fonctionne',
    soustitre: 'Module 1', icone: 'Globe', couleur: 'blue',
    narration: 'Bienvenue dans ce module sur le fonctionnement du Web.',
  },
  {
    id: 2, type: 'concept', titre: 'Internet ≠ Web',
    texte: "Internet est l'infrastructure physique mondiale. Le Web est un service qui tourne dessus via HTTP.",
    highlight: 'infrastructure', icone: 'Network', couleur: 'yellow',
    narration: 'Internet et le Web sont deux choses différentes.',
  },
  {
    id: 3, type: 'schema', titre: 'Requête → Réponse',
    etapes: ['Tu tapes une URL', 'DNS résout le domaine', 'Requête HTTP envoyée', 'Serveur répond 200 OK'],
    icone: 'ArrowRight', couleur: 'pink',
    narration: 'Chaque page résulte d\'un échange requête-réponse.',
  },
  {
    id: 4, type: 'recap', titre: 'À retenir',
    points: ['Internet = infrastructure', 'Web = service HTTP', 'Navigateur = client'],
    icone: 'Star', couleur: 'green',
    narration: 'Retenons les trois points essentiels.',
  },
]

// Cast nécessaire car Remotion attend Record<string, unknown> par défaut
const VideoComp = VideoPresentation as unknown as React.ComponentType<Record<string, unknown>>

export function RemotionRoot() {
  return (
    <Composition
      id="VideoGen"
      component={VideoComp}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ slides: DEMO_SLIDES } as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => {
        const slidesList = props.slides as typeof DEMO_SLIDES;
        const format = props.format as string;
        const totalDuration = slidesList.reduce((acc, slide) => acc + (slide.durationInFrames || SLIDE_DURATION_FRAMES), 0);
        const { width, height } = getDimensions(format);
        return {
          durationInFrames: totalDuration > 0 ? totalDuration : SLIDE_DURATION_FRAMES,
          width,
          height,
          props
        };
      }}
    />
  )
}

registerRoot(RemotionRoot)
