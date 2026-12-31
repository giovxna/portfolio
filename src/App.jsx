import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import RouteManager from './components/layout/RouteManager'
import Home from './pages/Home'
import { easeOut } from './lib/motion'

// Home fica no bundle inicial porque é a porta de entrada.
// As outras três saem do bundle e carregam quando a rota é visitada.
const loadAbout = () => import('./pages/About')
const loadProjects = () => import('./pages/Projects')
const loadDetail = () => import('./pages/ProjectDetail')

// Uma aba aberta antes de uma publicação pede arquivos que não existem mais e a
// página ficava em branco. Recarregar busca a versão nova, já no endereço certo.
// O intervalo evita recarregar sem parar se o problema for a conexão.
const orReload = (load) => () =>
  load().catch((error) => {
    const last = Number(sessionStorage.getItem('reloadedAt'))
    if (Date.now() - last < 30_000) throw error
    sessionStorage.setItem('reloadedAt', String(Date.now()))
    window.location.reload()
    return new Promise(() => {})
  })

const About = lazy(orReload(loadAbout))
const Projects = lazy(orReload(loadProjects))
const ProjectDetail = lazy(orReload(loadDetail))

/** Reserva altura enquanto a rota lazy chega, para o rodapé não piscar no meio da tela. */
function RouteFallback() {
  return <div className="min-h-screen" aria-hidden="true" />
}

/** Cada página surge com um fade curto, no lugar do corte seco. */
function Pages() {
  const { pathname, key } = useLocation()

  // com a página já aberta, busca as outras: a troca não passa pelo vazio
  useEffect(() => {
    const timer = setTimeout(() => {
      // se a rede falhar aqui, a rota tenta de novo quando for visitada
      Promise.allSettled([loadAbout(), loadProjects(), loadDetail()])
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      key={pathname}
      // 'default' é a primeira visita: ali o fade só atrasaria o conteúdo
      initial={key === 'default' ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </motion.div>
  )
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
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-skip focus:rounded-full focus:bg-brand-violet focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-paper"
        >
          Pular para o conteúdo
        </a>

        <Header />

        {/* tabIndex -1 permite que o RouteManager mande o foco para cá a cada rota */}
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Suspense fallback={<RouteFallback />}>
            <Pages />
          </Suspense>
        </main>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
