import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { heroCard } from '../../data/profile'
import Icon from '../ui/Icon'
import Panel from '../ui/Panel'
import { easeOut, lead, support } from '../../lib/motion'

function Portrait() {
  const [semFoto, setSemFoto] = useState(false)

  return (
    <div className="w-full max-w-[280px] lg:w-[340px] lg:max-w-none">
      <div className="bg-brand-lime rounded-[1.75rem] overflow-hidden aspect-square">
        {semFoto ? (
          <div className="w-full h-full flex items-center justify-center text-text-main text-6xl font-bold tracking-tight">
            GS
          </div>
        ) : (
          // só a escala se move: opacity 0 atrasaria a pintura do maior elemento da tela
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.3, ease: easeOut }}
            src="/giovana.webp"
            alt="Giovana Siqueira"
            width="800"
            height="800"
            onError={() => setSemFoto(true)}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}
      </div>
    </div>
  )
}

function Contacts() {
  return (
    <motion.div
      variants={support}
      custom={0.2}
      initial="hidden"
      animate="show"
      className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-x-8 gap-y-3 border-t border-text-main/20 mt-12 py-5"
    >
      <p className="shrink-0 font-semibold text-text-main">
        {heroCard.name}
        <span className="block text-sm font-medium text-text-light">{heroCard.role}</span>
      </p>

      <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-7 lg:gap-x-5">
        {heroCard.items.map(({ icon, label, href }) => (
          <li
            key={label}
            className="flex items-center gap-2 min-h-[44px] text-sm lg:text-[0.8125rem] text-text-main min-w-0"
          >
            <Icon name={icon} className="w-[15px] h-[15px] text-text-main" />
            {/* e-mail e URL refluem em vez de cortar: são o dado que a pessoa veio buscar */}
            {href ? (
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="min-w-0 py-2 [overflow-wrap:anywhere]"
              >
                <span className="link-line">{label}</span>
              </a>
            ) : (
              <span>{label}</span>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <Panel id="home" tone="paper" className="pt-8 md:pt-12">
      <motion.div
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-x-12 gap-y-8 lg:gap-y-6"
      >
        <motion.h1
          variants={lead}
          className="text-[clamp(1.8rem,9vw,3rem)] lg:text-[clamp(2.9rem,4.4vw,3.5rem)] leading-[1.08] max-w-[11.5em] text-balance lg:self-end font-bold tracking-[-0.035em]"
        >
          Oi, eu sou a Giovana, desenvolvedora backend
        </motion.h1>

        <div className="lg:self-start">
          <motion.p
            variants={support}
            custom={0.08}
            className="text-base md:text-lg leading-relaxed max-w-[32em] mb-8 text-pretty"
          >
            Construo APIs, serviços distribuídos e integrações em nuvem. Hoje na Webmotors, com
            passagens por Alper Seguros e Itaú Unibanco.
          </motion.p>

          <motion.div
            variants={support}
            custom={0.14}
            className="flex flex-wrap items-center gap-3"
          >
            <Link to="/projects" className="btn-pill inline-flex items-center gap-2">
              Ver Projetos
              <Icon name="arrowRight" className="w-[1.1em] h-[1.1em]" strokeWidth="2" />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center border border-brand-cherry px-6 py-[0.7rem] rounded-full text-[0.9rem] font-semibold text-brand-cherry hover:bg-brand-cherry hover:text-white transition-colors duration-500 active:scale-[0.97] active:duration-150"
            >
              Vamos Conversar
            </Link>
          </motion.div>
        </div>

        {/* no HTML vem por último, para o celular mostrar texto e botões antes da foto */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <Portrait />
        </div>
      </motion.div>

      <Contacts />
    </Panel>
  )
}
