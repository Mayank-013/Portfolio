'use client'
import { useEffect, useRef } from 'react'
import { useRive, Layout, Fit, Alignment } from '@rive-app/react-canvas'
import { useReducedMotion } from 'motion/react'
import { useInView } from '../hooks/useInView'

type RiveAnimationProps = {
  /** Path under /public or absolute URL to a .riv file */
  src: string
  className?: string
  artboard?: string
  animations?: string | string[]
  stateMachines?: string | string[]
  autoplay?: boolean
  fit?: 'contain' | 'cover' | 'fill' | 'fitWidth' | 'fitHeight' | 'none' | 'scaleDown'
}

const FIT_MAP = {
  contain: Fit.Contain,
  cover: Fit.Cover,
  fill: Fit.Fill,
  fitWidth: Fit.FitWidth,
  fitHeight: Fit.FitHeight,
  none: Fit.None,
  scaleDown: Fit.ScaleDown,
} as const

/**
 * Thin wrapper around [@rive-app/react-canvas](https://github.com/rive-app/rive-wasm)
 * Pauses the runtime when scrolled offscreen.
 */
export function RiveAnimation({
  src,
  className = '',
  artboard,
  animations,
  stateMachines,
  autoplay = true,
  fit = 'contain',
}: RiveAnimationProps) {
  const reduce = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapRef, { rootMargin: '15% 0px', threshold: 0.05 })

  const { RiveComponent, rive } = useRive({
    src,
    artboard,
    animations,
    stateMachines,
    autoplay: reduce ? false : autoplay,
    layout: new Layout({
      fit: FIT_MAP[fit],
      alignment: Alignment.Center,
    }),
  })

  useEffect(() => {
    if (!rive || reduce) return
    if (inView) rive.play()
    else rive.pause()
  }, [rive, inView, reduce])

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <RiveComponent className="h-full w-full" />
    </div>
  )
}
