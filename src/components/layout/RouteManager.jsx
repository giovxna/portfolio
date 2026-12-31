import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Substitui o ScrollToTop, que tinha três problemas:
 * 1. dava scrollTo(0,0) em toda troca de rota, inclusive no "voltar" — então
 *    voltar de um projeto para /projects jogava a pessoa no topo do grid;
 * 2. atropelava o scroll nativo de hash, o que fazia o "Vamos Conversar"
 *    cair no topo da Home em vez do rodapé de contato;
 * 3. não movia o foco nem trocava o <title>, então quem usa leitor de tela
 *    não tinha nenhum sinal de que a página mudou.
 */

const TITLES = {
  '/': 'Giovana Siqueira | Desenvolvedora Backend',
  '/about': 'Sobre | Giovana Siqueira',
  '/projects': 'Projetos | Giovana Siqueira',
}

// posição de scroll por entrada do histórico, para restaurar no voltar/avançar
const scrollPositions = new Map()

export default function RouteManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const isFirstRender = useRef(true)
  const lastPath = useRef(pathname)

  // assume o controle da restauração: senão o navegador briga com a gente
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Projeto | Giovana Siqueira'
  }, [pathname])

  // Guarda a posição enquanto a pessoa rola. Medir só na saída não serve: a
  // página já encolheu na troca. O teste da chave descarta esse encolhimento.
  useEffect(() => {
    const save = () => {
      if ((window.history.state?.key ?? 'default') === key) {
        scrollPositions.set(key, window.scrollY)
      }
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])

  useEffect(() => {
    // 'instant' em troca de página: deslizar até o topo competia com a entrada
    const jumpTo = (top) => window.scrollTo({ top, behavior: 'instant' })
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    let frame

    // POP = voltar/avançar: restaura onde a pessoa estava.
    // Espera a rota (que pode ser lazy) ter altura para isso, por até ~1s.
    if (navigationType === 'POP') {
      const saved = scrollPositions.get(key)
      if (saved != null) {
        let tries = 60
        const restore = () => {
          const reachable = document.documentElement.scrollHeight - window.innerHeight
          if (reachable < saved && tries-- > 0) {
            frame = requestAnimationFrame(restore)
            return
          }
          jumpTo(saved)
        }
        frame = requestAnimationFrame(restore)
        return () => cancelAnimationFrame(frame)
      }
    }

    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        // scroll-padding-top no html compensa o header sticky
        frame = requestAnimationFrame(() => target.scrollIntoView())
        return () => cancelAnimationFrame(frame)
      }
    }

    // clicou na página em que já está: desliza, em vez de pular (o CSS decide)
    if (samePage) window.scrollTo({ top: 0 })
    else jumpTo(0)
  }, [key, hash, pathname, navigationType])

  // Move o foco para o conteúdo principal a cada navegação, menos no primeiro
  // load (onde roubar o foco atrapalharia quem está começando pelo topo).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}
