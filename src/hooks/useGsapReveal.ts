import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapReveal<T extends HTMLElement>(
  options: {
    y?: number
    duration?: number
    stagger?: number
    start?: string
    childSelector?: string
  } = {},
) {
  const ref = useRef<T>(null)
  const {
    y = 28,
    duration = 1.05,
    stagger = 0.09,
    start = 'top 92%',
    childSelector,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const targets = childSelector ? el.querySelectorAll(childSelector) : [el]
      gsap.set(targets, { clearProps: 'all', opacity: 1, y: 0 })
      return
    }

    let tween: gsap.core.Tween | undefined

    const ctx = gsap.context(() => {
      const targets = childSelector ? el.querySelectorAll(childSelector) : [el]

      tween = gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none none',
            once: true,
            invalidateOnRefresh: true,
          },
        },
      )
    }, el)

    const playIfVisible = () => {
      if (!tween) return
      const st = tween.scrollTrigger
      if (!st) return
      if (tween.progress() >= 1) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      if (rect.top < vh * 0.95 && rect.bottom > 0) {
        tween.progress(1)
        st.kill()
      }
    }

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      playIfVisible()
    })
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
      playIfVisible()
    }, 150)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      ctx.revert()
    }
  }, [y, duration, stagger, start, childSelector])

  return ref
}
