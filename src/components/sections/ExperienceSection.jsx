import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import { experience } from '../../data/experience'
import Icon from '../ui/Icon'
import { easeOut } from '../../lib/motion'

function ExpItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `exp-panel-${item.id}`
  const buttonId = `exp-trigger-${item.id}`

  return (
    <div className="border-b border-border">
      {/* Era uma <div onClick>: inalcançável por teclado e invisível como controle
          para leitor de tela, o que deixava os bullets de cada cargo inacessíveis.
          Agora é um <button> de verdade, com aria-expanded e aria-controls. */}
      <button
        type="button"
        id={buttonId}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`group w-full text-left grid grid-cols-1 md:grid-cols-[180px_1.4fr_1fr] gap-2 md:gap-6 px-3 sm:px-4 py-6 md:py-7 rounded-xl transition-colors duration-500 ${
          open ? 'bg-brand-lilac' : 'hover:bg-brand-lilac'
        }`}
      >
        <div className="text-sm">
          {/* tabular-nums alinha os anos na coluna, agora que a fonte mono é real */}
          <strong className="block font-semibold text-text-main mb-0.5 tabular-nums">
            {item.period}
          </strong>
          <span className="text-sm text-text-light">{item.duration}</span>
        </div>

        <div className="text-brand-violet font-bold tracking-[-0.03em] text-[1.3rem] md:text-2xl leading-tight self-center transition-transform duration-[600ms] ease-spring group-hover:translate-x-1.5">
          {item.company}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4 text-text-light text-sm">
          <span>{item.role}</span>
          <span
            className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-[transform,background-color,border-color,color] duration-[600ms] ease-spring ${
              open
                ? 'rotate-180 bg-brand-violet border-brand-violet text-white'
                : 'border-text-light text-text-main'
            }`}
          >
            <Icon name="chevronDown" className="w-4 h-4" strokeWidth="2" />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-3 sm:px-4 md:pl-[220px] pt-4 pb-8">
              <ul className="flex flex-col gap-2.5 pt-2">
                {item.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-3 text-[0.95rem] text-text-light leading-relaxed max-w-[70ch]"
                  >
                    <span className="text-text-main">
                      <span className="block w-1.5 h-1.5 rounded-full bg-brand-mandarin -translate-y-0.5" />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-12 md:py-20">
      <div className="max-w-[1080px] mx-auto px-5 sm:px-6">
        <SectionTitle className="mb-6 md:mb-8">Experiência</SectionTitle>

        <div className="border-t border-border">
          {/* o cargo atual abre sozinho: é o que mais interessa a quem recruta */}
          {experience.map((item, index) => (
            <Reveal key={item.id} order={index} y={16}>
              <ExpItem item={item} defaultOpen={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
