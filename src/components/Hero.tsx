'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { ButtonLink } from './ui/Button'
import { usePauseVideoWhenOffscreen } from '../hooks/usePauseVideoWhenOffscreen'

const CATEGORIES = ['CI/CD & Build', 'Cloud & Kubernetes', 'AI / LLM Infra', 'Observability']
const TRUSTED = ['DriveYo', 'Nitara', 'CSULB', 'AWS Certified']

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const VIDEO_SRC = '/create_a_wave_like_short_veide.mp4'

type HeroProps = {
  onVideoReady?: () => void
}

export function Hero({ onVideoReady }: HeroProps) {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const onReadyRef = useRef(onVideoReady)
  const notifiedRef = useRef(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const showVideo = !reduce && !videoFailed

  onReadyRef.current = onVideoReady

  const notifyReady = () => {
    if (notifiedRef.current) return
    notifiedRef.current = true
    onReadyRef.current?.()
  }

  usePauseVideoWhenOffscreen(videoRef, showVideo)

  useEffect(() => {
    if (reduce || videoFailed) notifyReady()
  }, [reduce, videoFailed])

  useEffect(() => {
    const video = videoRef.current
    if (!showVideo || !video) return

    video.muted = true
    video.defaultMuted = true
    video.volume = 0
    setVideoReady(false)

    const onPlaying = () => {
      setVideoReady(true)
      notifyReady()
    }

    const play = () => {
      const p = video.play()
      if (p) {
        p.catch(() => {
          setVideoFailed(true)
          notifyReady()
        })
      }
    }

    video.addEventListener('playing', onPlaying)
    if (video.readyState >= 2) play()
    else video.addEventListener('canplay', play, { once: true })

    const fallback = window.setTimeout(notifyReady, 4000)

    return () => {
      window.clearTimeout(fallback)
      video.pause()
      video.removeEventListener('canplay', play)
      video.removeEventListener('playing', onPlaying)
    }
  }, [showVideo])

  return (
    <section id="hero" className="relative h-svh w-full overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[#0a0a0a]" aria-hidden="true">
        {showVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            src={VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            onError={() => setVideoFailed(true)}
          />
        )}

        <div className="absolute inset-0 bg-black/45" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.2) 28%, rgba(10,10,10,0.35) 62%, rgba(10,10,10,0.92) 100%)',
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.35) 42%, transparent 78%)',
          }}
        />

        <div
          className="absolute -top-1/4 right-0 h-[70%] w-[55%]"
          style={{
            background:
              'radial-gradient(ellipse at 70% 25%, rgba(255,255,255,0.06), transparent 62%)',
          }}
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 sm:h-24"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(5,5,5,0.45) 45%, #050505 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex h-full flex-col container-armory py-5 sm:py-7 lg:py-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0, ease: EASE }}
          className="ml-auto max-w-[400px] pt-14 text-right sm:pt-16"
        >
          <ul className="space-y-1 sm:space-y-1.5">
            {CATEGORIES.map((c, i) => (
              <motion.li
                key={c}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.04 + i * 0.03, ease: EASE }}
                className="text-[1.05rem] font-medium leading-tight tracking-[-0.02em] text-white/95 sm:text-[1.25rem] lg:text-[1.4rem]"
              >
                {c}
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mt-4 flex flex-wrap items-center justify-end gap-x-5 gap-y-2 sm:mt-5"
          >
            {TRUSTED.map((brand) => (
              <span
                key={brand}
                className="text-[12px] font-semibold tracking-tight text-white/45 transition-colors hover:text-white/70 sm:text-[13px]"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-auto max-w-[880px] pb-2 sm:pb-3 lg:pb-4">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0, ease: EASE }}
            className="mb-3 font-bold leading-[0.98] tracking-[-0.045em] text-white sm:mb-4"
            style={{ fontSize: 'clamp(3.0rem, 8vw, 6.75rem)' }}
          >
            Infra that scales.
            <br />
            <span className="text-white/35">Agents that reason.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="mb-5 max-w-[44ch] text-[0.92rem] leading-[1.55] text-zinc-300/90 sm:mb-6 sm:text-[1.02rem]"
          >
            DevOps and platform engineer with 3+ years in CI/CD, Kubernetes, and AI/LLM
            workflows. Building reliable, observable systems that scale.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="mailto:mayankmaurya013@gmail.com" variant="primary" size="md">
              Email Me
              <ArrowRight weight="bold" size={16} />
            </ButtonLink>
            <ButtonLink href="#case-studies" variant="secondary" size="md">
              View Work
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
