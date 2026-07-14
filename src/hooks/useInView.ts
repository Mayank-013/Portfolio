'use client'
import { useEffect, useRef, useState, type RefObject } from 'react'

type InViewOptions = {
  rootMargin?: string
  threshold?: number | number[]
  /** If true, disconnect after first enter */
  once?: boolean
}

/**
 * Tracks whether `ref` is in (or near) the viewport.
 * Use to start/pause expensive animations and media.
 */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  options: InViewOptions = {},
): boolean {
  const { rootMargin = '10% 0px', threshold = 0.12, once = false } = options
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let disconnected = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          setInView(true)
          if (once) {
            disconnected = true
            io.disconnect()
          }
        } else if (!once && !disconnected) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin, threshold, once])

  return inView
}

/** Convenience: boolean + attachable ref for components without an existing ref. */
export function useInViewRef<T extends Element = HTMLElement>(options?: InViewOptions) {
  const ref = useRef<T | null>(null)
  const inView = useInView(ref, options)
  return { ref, inView }
}
