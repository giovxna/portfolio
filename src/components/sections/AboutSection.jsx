import { skills } from '../../data/skills'
import Panel from '../ui/Panel'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

export default function AboutSection() {
  return (
    <Panel id="about" tone="lime" className="pt-12 md:pt-20 pb-12 md:pb-20">
      <SectionTitle className="mb-6 md:mb-8">Sobre mim</SectionTitle>

      <Reveal
        as="p"
        order={1}
        className="text-[clamp(1.1rem,1.9vw,1.45rem)] leading-normal max-w-[34em] text-pretty mb-10 md:mb-14"
      >
        Desenvolvedora de software com 3 anos de experiência em sistemas distribuídos, arquitetura e
        aplicações em nuvem. Já automatizei processos de dados, migrei sistemas legados para a AWS e
        desenvolvi interfaces com foco em usabilidade.
      </Reveal>

      <Reveal as="h3" className="text-[1.3rem] leading-tight tracking-[-0.03em] font-bold mb-4">
        Tecnologias
      </Reveal>

      <dl className="border-t border-text-main/20">
        {skills.map(({ label, techs }, i) => (
          <Reveal
            order={i}
            y={12}
            key={label}
            className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-x-6 gap-y-1 py-5 border-b border-text-main/20 md:items-baseline"
          >
            <dt className="font-medium">{label}</dt>
            <dd className="text-base md:text-lg font-semibold leading-snug">{techs.join(', ')}</dd>
          </Reveal>
        ))}
      </dl>
    </Panel>
  )
}
