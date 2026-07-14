'use client'
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { animate } from 'animejs'
import { useReducedMotion } from 'motion/react'
import { NoiseOverlay } from './NoiseOverlay'
import { usePauseVideoWhenOffscreen } from '../hooks/usePauseVideoWhenOffscreen'

/** Preferred path; falls back if missing. */
const VIDEO_CANDIDATES = [
  '/videos/hero-bg.mp4',
  '/create_a_wave_like_short_veide.mp4',
]

const YT_ID = 'G_HvpeYV9vE'
const YT_START = 1
const YT_EMBED = `https://www.youtube.com/embed/${YT_ID}?start=${YT_START}&autoplay=1&rel=0&modestbranding=1`

type AnimeHandle = { pause: () => void; cancel?: () => void }

function LightningMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`video-logo ${className}`}
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M68 8 L28 72 H58 L48 132 L96 58 H64 L68 8 Z"
        stroke="white"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.06)"
      />
      <path
        d="M68 8 L28 72 H58 L48 132 L96 58 H64 L68 8 Z"
        stroke="white"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.45"
      />
    </svg>
  )
}

function PlaceholderBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070707]" aria-hidden="true">
      <div
        className="absolute -left-[10%] top-[20%] h-[55%] w-[45%] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.16), transparent 70%)',
        }}
      />
      <div
        className="absolute -right-[5%] top-[10%] h-[50%] w-[40%] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.12), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[30%] h-[45%] w-[50%] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent 70%)',
        }}
      />
    </div>
  )
}

function PlayVideoCursor({
  visible,
  cursorRef,
}: {
  visible: boolean
  cursorRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={cursorRef}
      className="pointer-events-none absolute top-0 left-0 z-[20] will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transform: 'translate3d(-9999px, -9999px, 0)',
      }}
      aria-hidden="true"
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className="relative px-2.5 py-2.5">
          <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-white" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-white" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white" />
          <span className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-white" />

          <div className="bg-white px-4 py-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
              Play video
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function VideoFeatureSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [videoSrc, setVideoSrc] = useState(VIDEO_CANDIDATES[0])
  const [videoFailed, setVideoFailed] = useState(false)
  const candidateIndexRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [finePointer, setFinePointer] = useState(false)

  const showBgVideo = !reduce && !videoFailed && !playing
  const useCustomCursor = finePointer && !playing && !reduce

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const sync = () => setFinePointer(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  usePauseVideoWhenOffscreen(videoRef, showBgVideo)
  useEffect(() => {
    const video = videoRef.current
    if (!showBgVideo || !video) return

    video.muted = true
    video.defaultMuted = true
    video.volume = 0

    const play = () => {
      const p = video.play()
      if (p) p.catch(() => setVideoFailed(true))
    }

    if (video.readyState >= 2) play()
    else video.addEventListener('canplay', play, { once: true })

    return () => {
      video.pause()
      video.removeEventListener('canplay', play)
    }
  }, [showBgVideo, videoSrc])

  const onVideoError = () => {
    const next = candidateIndexRef.current + 1
    if (next < VIDEO_CANDIDATES.length) {
      candidateIndexRef.current = next
      setVideoSrc(VIDEO_CANDIDATES[next])
      setVideoFailed(false)
    } else {
      setVideoFailed(true)
    }
  }

  const moveCursor = useCallback((clientX: number, clientY: number) => {
    const section = sectionRef.current
    const cursor = cursorRef.current
    if (!section || !cursor) return
    const rect = section.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const logo = section.querySelector<HTMLElement>('.video-logo')
    const label = section.querySelector<HTMLElement>('.video-watch-label')
    const anims: AnimeHandle[] = []

    // Never animate opacity on the section root, it soft-composites the video
    // until a scroll forces a layer reset.
    section.style.opacity = '1'

    if (reduce) {
      if (logo) {
        logo.style.opacity = '1'
        logo.style.transform = 'none'
      }
      if (label) label.style.opacity = '1'
      return
    }

    if (logo) {
      logo.style.opacity = '0'
      logo.style.transform = 'scale(0.9)'
    }
    if (label) label.style.opacity = '0'

    let started = false
    const start = () => {
      if (started) return
      started = true

      if (logo) {
        anims.push(
          animate(logo, {
            opacity: [0, 1],
            scale: [0.9, 1],
            duration: 1100,
            delay: 120,
            ease: 'outExpo',
          }),
        )
      }

      if (label) {
        anims.push(
          animate(label, {
            opacity: [0, 1],
            duration: 800,
            delay: 280,
            ease: 'outExpo',
          }),
        )
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start()
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(section)

    return () => {
      io.disconnect()
      anims.forEach((a) => {
        a.pause()
        a.cancel?.()
      })
    }
  }, [reduce])

  return (
    <section
      ref={sectionRef}
      id="video-feature"
      className={`relative h-[280px] w-full overflow-hidden border-y border-white/[0.08] bg-black sm:h-[360px] lg:h-[520px] ${
        useCustomCursor ? 'cursor-none' : ''
      }`}
      aria-label="Paper Review video"
      onMouseEnter={(e) => {
        if (!useCustomCursor) return
        setHovering(true)
        moveCursor(e.clientX, e.clientY)
      }}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={(e) => {
        if (!useCustomCursor) return
        moveCursor(e.clientX, e.clientY)
      }}
      onClick={() => {
        if (!playing) setPlaying(true)
      }}
      role={!playing ? 'button' : undefined}
      tabIndex={!playing ? 0 : undefined}
      onKeyDown={(e) => {
        if (!playing && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          setPlaying(true)
        }
      }}
    >
      {playing ? (
        <>
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={YT_EMBED}
            title="Paper Review"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="absolute bottom-5 left-5 z-[5] cursor-pointer border border-white/25 bg-black/80 px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-black hover:text-white sm:bottom-6 sm:left-8"
            onClick={(e) => {
              e.stopPropagation()
              setPlaying(false)
            }}
          >
            Close
          </button>
        </>
      ) : (
        <>
          <div className="absolute inset-0" aria-hidden="true">
            <PlaceholderBlobs />

            {showBgVideo && (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={videoSrc}
                poster="/hero-bg.jpg"
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                controls={false}
                disablePictureInPicture
                aria-hidden="true"
                onError={onVideoError}
              />
            )}

            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(5,5,5,0.28) 0%, rgba(5,5,5,0.12) 45%, rgba(5,5,5,0.4) 100%)',
              }}
            />
            <NoiseOverlay opacity={0.03} />
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-1/4 z-[2] w-px bg-white/[0.1]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 left-2/4 z-[2] w-px bg-white/[0.1]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 left-3/4 z-[2] w-px bg-white/[0.1]" aria-hidden="true" />

          <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center">
            <LightningMark className="h-[88px] w-[76px] drop-shadow-[0_0_28px_rgba(255,255,255,0.18)] sm:h-[110px] sm:w-[94px] lg:h-[132px] lg:w-[112px]" />
          </div>

          <p className="video-watch-label pointer-events-none absolute top-10 right-6 z-[4] font-mono text-[10px] tracking-[0.22em] text-white/70 uppercase sm:top-14 sm:right-14 sm:text-[11px] lg:top-16 lg:right-20">
            Paper Review
          </p>

          {/* Touch / coarse pointer fallback */}
          {!finePointer && (
            <div className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center">
              <div className="relative px-2.5 py-2.5">
                <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-white" />
                <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-white" />
                <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white" />
                <span className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-white" />
                <div className="bg-white px-4 py-2.5">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
                    Play video
                  </span>
                </div>
              </div>
            </div>
          )}

          {useCustomCursor && <PlayVideoCursor visible={hovering} cursorRef={cursorRef} />}
        </>
      )}
    </section>
  )
}
