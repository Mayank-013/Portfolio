import { lazy, startTransition, Suspense, useCallback, useEffect, useState } from 'react'
import { MinimalMenu } from './components/MinimalMenu'
import { Hero } from './components/Hero'

const AnimatedBackground = lazy(() =>
  import('./components/AnimatedBackground').then((m) => ({ default: m.AnimatedBackground })),
)
const NeuralEnginesSection = lazy(() =>
  import('./components/NeuralEnginesSection').then((m) => ({ default: m.NeuralEnginesSection })),
)
const ServicesAndStatsSection = lazy(() =>
  import('./components/ServicesAndStatsSection').then((m) => ({
    default: m.ServicesAndStatsSection,
  })),
)
const ProjectsSection = lazy(() =>
  import('./components/projects').then((m) => ({ default: m.ProjectsSection })),
)
const VideoFeatureSection = lazy(() =>
  import('./components/VideoFeatureSection').then((m) => ({ default: m.VideoFeatureSection })),
)
const MarqueeBand = lazy(() =>
  import('./components/MarqueeBand').then((m) => ({ default: m.MarqueeBand })),
)
const Services = lazy(() =>
  import('./components/Services').then((m) => ({ default: m.Services })),
)
const Stats = lazy(() => import('./components/Stats').then((m) => ({ default: m.Stats })))
const ProductStats = lazy(() =>
  import('./components/ProductStats').then((m) => ({ default: m.ProductStats })),
)
const Approach = lazy(() =>
  import('./components/Approach').then((m) => ({ default: m.Approach })),
)
const FeatureTabs = lazy(() =>
  import('./components/FeatureTabs').then((m) => ({ default: m.FeatureTabs })),
)
const Integrations = lazy(() =>
  import('./components/Integrations').then((m) => ({ default: m.Integrations })),
)
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((m) => ({ default: m.Testimonials })),
)
const Articles = lazy(() =>
  import('./components/Articles').then((m) => ({ default: m.Articles })),
)
const FAQ = lazy(() => import('./components/FAQ').then((m) => ({ default: m.FAQ })))
const FinalCTA = lazy(() =>
  import('./components/FinalCTA').then((m) => ({ default: m.FinalCTA })),
)
const FooterSection = lazy(() =>
  import('./components/FooterSection').then((m) => ({ default: m.FooterSection })),
)

export default function App() {
  const [heroReady, setHeroReady] = useState(false)

  const onVideoReady = useCallback(() => {
    startTransition(() => setHeroReady(true))
  }, [])

  // Lazy sections mount after hero, refresh ScrollTrigger so reveals aren't stuck
  useEffect(() => {
    if (!heroReady) return
    let cancelled = false
    const run = async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (cancelled) return
      requestAnimationFrame(() => ScrollTrigger.refresh())
      window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh()
      }, 300)
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [heroReady])

  return (
    <>
      {heroReady && (
        <Suspense fallback={null}>
          <AnimatedBackground />
        </Suspense>
      )}
      <MinimalMenu />
      <main className="relative z-10">
        <Hero onVideoReady={onVideoReady} />
        {heroReady && (
          <>
            <Suspense fallback={null}>
              <NeuralEnginesSection />
            </Suspense>
            <Suspense fallback={null}>
              <ServicesAndStatsSection />
            </Suspense>
            {/* Isolated boundary + cream placeholder so sibling lazy loads never blank this section */}
            <Suspense
              fallback={
                <div
                  id="case-studies"
                  style={{ background: '#f2f2f0', minHeight: '70vh' }}
                  aria-hidden="true"
                />
              }
            >
              <ProjectsSection />
            </Suspense>
            <Suspense fallback={null}>
              <VideoFeatureSection />
            </Suspense>
            <Suspense fallback={null}>
              <MarqueeBand />
              <Services />
              <Stats />
              <ProductStats />
              <Approach />
              <FeatureTabs />
              <Integrations />
            </Suspense>
            <Suspense fallback={null}>
              <Testimonials />
            </Suspense>
            <Suspense fallback={null}>
              <Articles />
            </Suspense>
            <Suspense fallback={null}>
              <FAQ />
              <FinalCTA />
              <FooterSection />
            </Suspense>
          </>
        )}
      </main>
    </>
  )
}
