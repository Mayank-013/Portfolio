type NoiseOverlayProps = {
  className?: string
  /** 0–1 opacity */
  opacity?: number
  blend?: 'overlay' | 'multiply' | 'soft-light'
  absolute?: boolean
}

/**
 * Lightweight CSS-noise layer. Prefer one per section (or the global .site-grain)
 * instead of inlining feTurbulence SVGs everywhere.
 */
export function NoiseOverlay({
  className = '',
  opacity = 0.04,
  blend = 'overlay',
  absolute = true,
}: NoiseOverlayProps) {
  return (
    <div
      className={`pointer-events-none noise-overlay ${absolute ? 'absolute inset-0' : ''} ${className}`}
      aria-hidden="true"
      style={{
        opacity,
        mixBlendMode: blend,
      }}
    />
  )
}
