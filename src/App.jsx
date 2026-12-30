import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import RouteManager from './components/layout/RouteManager'
import Home from './pages/Home'

// Home fica no bundle inicial porque é a porta de entrada.
// As outras três saem do bundle e carregam quando a rota é visitada.
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))

/** Reserva altura enquanto a rota lazy chega, para a troca não colapsar o layout. */
function RouteFallback() {
  return <div className="min-h-[60vh]" aria-hidden="true" />
}

export default function App() {
  return (
    // reducedMotion="user" desliga as animações de movimento do framer-motion
    // quando o sistema pede menos movimento, preservando só as de opacidade
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteManager />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-skip focus:rounded-full focus:bg-brand-cherry focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-paper"
        >
          Pular para o conteúdo
        </a>

        <Header />

        {/* tabIndex -1 permite que o RouteManager mande o foco para cá a cada rota */}
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
