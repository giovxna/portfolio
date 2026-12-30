import { Link } from 'react-router-dom'
import { footerLinks } from '../../data/navigation'
import Icon from '../ui/Icon'
import Panel from '../ui/Panel'
import Reveal from '../ui/Reveal'

const EMAIL = 'siqueira.giiovana@gmail.com'

const linkClass = 'flex min-h-[44px] items-center font-semibold focus-visible:outline-brand-paper'

export default function Footer() {
  return (
    <Panel as="footer" id="contact" tone="violet" className="mb-2 sm:mb-3 pt-12 md:pt-20 pb-6">
      <Reveal
        as="h2"
        className="text-[clamp(1.8rem,4.2vw,3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-balance text-brand-paper max-w-[24ch] mb-8 md:mb-10"
      >
        Chegou até aqui, então bora conversar?
      </Reveal>

      <Reveal order={1} y={12} className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href={`mailto:${EMAIL}`}
          className="arrow-up inline-flex items-center gap-2 bg-brand-paper text-brand-violet px-6 md:px-7 py-3 rounded-full font-semibold text-[0.95rem] hover:bg-brand-lime focus-visible:outline-brand-paper transition-[background-color,transform] duration-500 active:scale-[0.97] active:duration-150"
        >
          Entre em Contato
          <Icon name="arrowUpRight" className="w-[1.1em] h-[1.1em]" strokeWidth="2" />
        </a>
        {/* o endereço também em texto: quem não tem cliente de e-mail pode copiar */}
        <span className="text-base md:text-lg font-semibold [overflow-wrap:anywhere] select-all">
          {EMAIL}
        </span>
      </Reveal>

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 mt-12 md:mt-20 pt-5 border-t border-brand-paper/30">
        <div className="flex flex-wrap gap-x-7">
          {footerLinks.map(({ label, href, to }) =>
            to ? (
              <Link key={label} to={to} className={linkClass}>
                <span className="link-line">{label}</span>
              </Link>
            ) : (
              <a key={label} href={href} target="_blank" rel="noreferrer" className={linkClass}>
                <span className="link-line">{label}</span>
              </a>
            )
          )}
        </div>
        <p className="text-sm">Giovana © 2026</p>
      </div>
    </Panel>
  )
}
