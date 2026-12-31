import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { profileCard } from '../data/profile'
import Panel from '../components/ui/Panel'
import Reveal from '../components/ui/Reveal'
import { lead, support } from '../lib/motion'

function ProfileCard({ data }) {
  return (
    <motion.div
      variants={support}
      initial="hidden"
      animate="show"
      className="lg:sticky lg:top-28 border border-border rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(33,21,79,0.10)]"
    >
      {/* flex-wrap: em tela estreita nome e status empilham em vez de se
          comprimirem, já que o status usa nowrap */}
      <div className="bg-brand-violet px-6 py-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="text-white font-semibold tracking-tight">{data.name}</span>
        <span className="flex items-center gap-2 text-white text-xs font-medium whitespace-nowrap">
          <span
            className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0"
            aria-hidden="true"
          />
          {data.status}
        </span>
      </div>

      <div className="bg-white">
        {data.rows.map(({ label, value, highlight }) => (
          <div
            key={label}
            className="grid grid-cols-[112px_1fr] gap-4 px-6 py-4 border-b border-border last:border-b-0 items-center"
          >
            <span className="text-sm text-text-light">{label}</span>
            <span
              className={`text-sm ${highlight ? 'font-semibold text-text-main' : 'font-medium text-text-main'}`}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function About() {
  return (
    <>
      {/* a base extra em telas menores é o espaço que o cartão invade */}
      <Panel tone="lime" className="pt-12 md:pt-16 pb-28 lg:pb-16">
        <motion.div className="lg:max-w-[58%]" variants={lead} initial="hidden" animate="show">
          <h1 className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold tracking-[-0.035em] leading-[1.08] text-balance">
            Um pouco sobre mim
          </h1>
          <blockquote className="mt-5 font-medium tracking-[-0.02em] text-[clamp(1.15rem,1.9vw,1.4rem)] leading-snug max-w-[24em] text-pretty">
            “Entrei na área para criar coisas que façam diferença na vida de outras pessoas.”
          </blockquote>
        </motion.div>
      </Panel>

      <section className="max-w-[1080px] mx-auto px-5 sm:px-6 pb-12 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-16">
          {/* o cartão sobe sobre o bloco lima e acompanha a leitura */}
          <aside className="lg:order-2 -mt-20 lg:-mt-56">
            <ProfileCard data={profileCard} />
          </aside>

          <div className="lg:pt-16 space-y-6 text-text-light text-base leading-[1.75]">
            {/* first-letter no lugar de um <span> solto: o leitor de tela lia a palavra sem a inicial */}
            <Reveal
              as="p"
              y={14}
              className="first-letter:float-left first-letter:font-bold first-letter:text-[3.75rem] first-letter:leading-[0.85] first-letter:pr-3 first-letter:pt-1 first-letter:text-brand-violet"
            >
              Meu primeiro contato com código foi mexendo em temas do Tumblr. Cresci na{' '}
              <strong className="text-text-main font-semibold">Zona Leste de São Paulo</strong>{' '}
              desmontando layouts para descobrir por que funcionavam, e essa curiosidade me levou à{' '}
              <strong className="text-text-main font-semibold">SPTech</strong>. Foi lá que me
              encontrei no backend e na arquitetura de software.
            </Reveal>
            <Reveal as="p" y={14}>
              No <strong className="text-text-main font-semibold">Itaú Unibanco</strong>, trabalhei
              com dados. Automatizei a coleta e o processamento com Python e AWS e criei controles
              de qualidade para os indicadores que a liderança usava nas decisões. Foi ali que
              entendi o que é trabalhar em grande escala.
            </Reveal>
            <Reveal as="p" y={14}>
              Na <strong className="text-text-main font-semibold">Alper Seguros</strong>, desenvolvi
              APIs em C# e .NET para propostas, cotações e apólices. Também trabalhei na redução de
              custos do Azure e no monitoramento das aplicações.
            </Reveal>
            <Reveal as="p" y={14}>
              Hoje, na <strong className="text-text-main font-semibold">Webmotors</strong>, crio
              microsserviços com .NET e AWS e acompanho tudo pelo Datadog. Para mim, uma entrega só
              termina quando o serviço está rápido e estável em produção. No momento, estudo para a
              certificação AWS Developer.
            </Reveal>
            <Reveal as="p" y={14}>
              Fora do trabalho, faço{' '}
              <Link to="/projects" className="link link-line is-on text-brand-violet font-semibold">
                projetos pessoais
              </Link>{' '}
              para testar ideias novas e resolver problemas de outras pessoas. O resto do tempo vai
              para música, leitura e arte.
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
