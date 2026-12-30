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

  // assume o controle da restauração: senão o navegador briga com a gente
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Projeto | Giovana Siqueira'
  }, [pathname])

  // guarda a posição ao sair desta entrada do histórico
  useEffect(() => {
    const save = () => scrollPositions.set(key, window.scrollY)
    window.addEventListener('pagehide', save)
    return () => {
      save()
      window.removeEventListener('pagehide', save)
    }
  }, [key])

  useEffect(() => {
    // POP = voltar/avançar: restaura onde a pessoa estava.
    // O rAF dá um frame para a rota (que pode ser lazy) pintar antes do scroll.
    if (navigationType === 'POP') {
      const saved = scrollPositions.get(key)
      if (saved != null) {
        requestAnimationFrame(() => window.scrollTo(0, saved))
        return
      }
    }

    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        // scroll-padding-top no html compensa o header sticky
        requestAnimationFrame(() => target.scrollIntoView())
        return
      }
    }

    window.scrollTo(0, 0)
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
