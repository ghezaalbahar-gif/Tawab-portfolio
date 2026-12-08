import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import HomePage from '@/app/page'
import ProjectDetail from '@/app/projects/[slug]/page'
import ResearchDetail from '@/app/research/[slug]/page'
import { ThemeProvider } from '@/components/theme-provider'
import { CursorEffects } from '@/components/cursor-effects'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function NotFound() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 pb-24 pt-40 md:px-8">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <a href="/" className="mt-5 inline-block text-primary hover:underline">Return home</a>
    </main>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div key={location.pathname} className="page-enter">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/research/:slug" element={<ResearchDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ThemeProvider defaultTheme="light">
        <ScrollProgress />
        <CursorEffects />
        <SiteHeader />
        <AnimatedRoutes />
        <SiteFooter />
      </ThemeProvider>
    </BrowserRouter>
  )
}
