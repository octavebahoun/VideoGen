// src/slides/index.tsx
import React from 'react'
import type { Slide } from '../../shared/types'
import { TitleSlide } from './TitleSlide'
import { ConceptSlide } from './ConceptSlide'
import { SchemaSlide } from './SchemaSlide'
import { ListSlide, RecapSlide } from './ListSlide'
import { QuoteSlide } from './QuoteSlide'

interface Props {
  slide: Slide
  index: number
  total: number
}

export function SlideRenderer({ slide, index, total }: Props) {
  switch (slide.type) {
    case 'title':
      return <TitleSlide slide={slide} index={index} total={total} />
    case 'concept':
      return <ConceptSlide slide={slide} index={index} total={total} />
    case 'schema':
      return <SchemaSlide slide={slide} index={index} total={total} />
    case 'list':
      return <ListSlide slide={slide} index={index} total={total} />
    case 'recap':
      return <RecapSlide slide={slide} index={index} total={total} />
    case 'quote':
      return <QuoteSlide slide={slide} index={index} total={total} />
    default:
      return null
  }
}
