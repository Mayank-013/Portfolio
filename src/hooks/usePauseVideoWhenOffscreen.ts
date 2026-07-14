'use client'
import { useEffect, useRef, type RefObject } from 'react'

/**
 * Pause/play a media element based on viewport visibility.
 * Keeps decoder idle when the element is offscreen.
 */
export function usePauseVideoWhenOffscreen(
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled = true,
  rootMargin = '20% 0px',
) {
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  useEffect(() => {
    const video = videoRef.current
    if (!video || !enabled) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry || !enabledRef.current) return
        if (entry.isIntersecting) {
          const p = video.play()
          if (p) p.catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin, threshold: 0.05 },
    )

    io.observe(video)
    return () => {
      io.disconnect()
      video.pause()
    }
  }, [videoRef, enabled, rootMargin])
}
