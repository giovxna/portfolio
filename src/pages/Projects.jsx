import { motion, useReducedMotion } from 'framer-motion'
import { allProjects, projectDetails } from '../data/projects'
import Panel from '../components/ui/Panel'
import ProjectCard from '../components/ui/ProjectCard'
import ProjectCover from '../components/ui/ProjectCover'
import Reveal from '../components/ui/Reveal'
import { easeOut } from '../lib/motion'

// Capas desenhadas que abrem a página: Employee CRUD, Posie e LiterAlura.
// `from` é a distância até o centro: elas começam empilhadas e se abrem em leque.
const showcase = [
  { id: 3, className: 'left-0 top-10', from: '75%', rotate: -6 },
  { id: 6, className: 'left-[30%] top-0 z-raised', from: '0%', rotate: 2 },
  { id: 10, className: 'right-0 top-12', from: '-75%', rotate: 8 },
]

/** Decorativa: os mesmos projetos aparecem na lista, com título e link. */
function Showcase() {
  const menosMovimento = useReducedMotion()

  return (
    <motion.div
      className="relative h-52 sm:h-72 w-full max-w-[520px] mx-auto"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      {showcase.map(({ id, className, from, rotate }) => (
        <motion.div
          key={id}
          initial={{ x: from, rotate: 0 }}
          animate={{ x: '0%', rotate }}
          transition={{
            type: 'spring',
            duration: 1.3,
            bounce: 0.15,
            delay: 0.15,
            // sem isto, a capa esperava 0,15s para descer quando o mouse saía
            y: { type: 'spring', duration: 0.8, bounce: 0.25 },
          }}
          whileHover={menosMovimento ? undefined : { y: -10 }}
          className={`absolute w-[40%] aspect-square rounded-[24px] overflow-hidden border-4 border-brand-paper shadow-[0_10px_30px_rgba(33,21,79,0.18)] ${className}`}
        >
          <ProjectCover id={id} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <>
      <Panel tone="lime" className="pt-10 md:pt-14 pb-10 md:pb-14 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOut }}
          >
            <h1 className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold tracking-[-0.035em] leading-[1.08]">
              Meus projetos
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed max-w-[34em] text-pretty">
              APIs em Java e .NET, sites e uma análise de dados. Alguns nasceram na faculdade ou em
              cursos, outros da vontade de aprender algo novo. Todos têm link para o código no
              GitHub.
            </p>
          </motion.div>
          <Showcase />
        </div>
      </Panel>

      <section className="max-w-[1080px] mx-auto px-5 sm:px-6 py-10 md:py-16">
        {/* os cards são h3; este h2 fecha a hierarquia sem poluir o visual */}
        <h2 className="sr-only">Todos os projetos</h2>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-12">
          {allProjects.map((project, i) => (
            <Reveal
              key={project.id}
              className={
                project.size === 'large' ? 'col-span-12 lg:col-span-8' : 'col-span-12 lg:col-span-4'
              }
              order={i % 2}
              y={28}
            >
              <ProjectCard
                project={project}
                to={projectDetails[project.id] ? `/projects/${project.id}` : undefined}
                imageHeight="h-56 md:h-[21rem]"
                titleClassName="text-[1.35rem]"
                priority={i === 0}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
