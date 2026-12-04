import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { Container } from '@/components/ui'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

const ProjectDetail = lazy(() =>
  import('@/pages/ProjectDetail').then((module) => ({ default: module.ProjectDetail })),
)
const DesignSystem = lazy(() =>
  import('@/pages/DesignSystem').then((module) => ({ default: module.DesignSystem })),
)

function RouteFallback() {
  return (
    <section className="py-16 md:py-24" aria-busy="true" aria-label="Loading page">
      <Container>
        <div className="h-6 w-40 rounded bg-surface" />
        <div className="mt-4 h-10 w-72 rounded bg-surface" />
      </Container>
    </section>
  )
}

export function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Layout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                {import.meta.env.DEV && <Route path="/design" element={<DesignSystem />} />}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  )
}

export default App
