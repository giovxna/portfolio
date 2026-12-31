import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/navigation'
import { easeOut } from '../../lib/motion'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const navRef = useRef(null)
  const [underline, setUnderline] = useState(null)
  const [hovered, setHovered] = useState(null)
  const { pathname } = useLocation()

  // Um traço só, que visita o link sob o mouse e volta para o ativo. Medido à mão: o layoutId do
  // framer-motion soma o scroll da página e errava a posição no header sticky.
  useLayoutEffect(() => {
    const nav = navRef.current
    const measure = () => {
      const target =
        nav.querySelector(`[href="${hovered}"]`) ?? nav.querySelector('[aria-current="page"]')
      setUnderline(target ? { left: target.offsetLeft, width: target.offsetWidth } : null)
    }
    measure()
    // refaz a conta quando a fonte carrega ou o menu aparece ao alargar a tela
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [pathname, hovered])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Esc fecha o menu e devolve o foco para o botão que o abriu
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // o estado ativo não pode ser só cor: ganha peso e um traço embaixo
  const navLinkClass = ({ isActive }) =>
    `link relative text-sm ${
      isActive
        ? 'font-semibold text-brand-violet'
        : 'font-medium text-text-light hover:text-text-main'
    }`

  return (
    // altura fixa: animar o padding no scroll refluía a página inteira
    <header
      className={`sticky top-0 z-header bg-brand-paper/90 backdrop-blur-lg py-4 transition-shadow duration-500 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-6 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="link logo font-bold tracking-tight text-xl sm:text-[1.4rem] leading-none text-brand-violet md:justify-self-start"
        >
          Giovana.
        </Link>

        <nav
          ref={navRef}
          aria-label="Navegação principal"
          onMouseLeave={() => setHovered(null)}
          className="relative hidden md:flex gap-8"
        >
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              end={to === '/'}
              // só mouse: no toque não existe "sair", e o traço ficaria preso
              onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(to)}
              className={navLinkClass}
            >
              {label}
            </NavLink>
          ))}
          {underline && (
            <span
              aria-hidden="true"
              style={{ width: underline.width, transform: `translateX(${underline.left}px)` }}
              className="absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-brand-violet transition-[transform,width] duration-[600ms] ease-spring"
            />
          )}
        </nav>

        <div className="hidden md:block justify-self-end">
          {/* só o hash: o rodapé está em toda página, então rola até ele sem
              trocar de rota. Link de router porque o RouteManager cuida do scroll */}
          <Link to="#contact" className="btn btn-pill">
            Vamos Conversar
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="link md:hidden -mr-2 w-11 h-11 flex flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={`block h-[2px] w-6 bg-brand-violet transition-transform duration-[600ms] ease-spring ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-brand-violet transition-opacity duration-500 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-brand-violet transition-transform duration-[600ms] ease-spring ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            key="mobile-menu"
            id="mobile-menu"
            aria-label="Navegação principal"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-5 pt-6 pb-1 flex flex-col gap-1 border-t border-border mt-5">
              {/* fecha o menu ao escolher um destino */}
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={label}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `link flex min-h-[44px] items-center text-base ${
                      isActive ? 'font-semibold text-text-main' : 'font-medium text-text-light'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn btn-pill justify-center mt-3"
              >
                Vamos Conversar
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
