import { motion } from 'framer-motion'
import { allProjects, projectDetails } from '../data/projects'
import Panel from '../components/ui/Panel'
import ProjectCard from '../components/ui/ProjectCard'
import ProjectCover from '../components/ui/ProjectCover'
import { easeOut, support } from '../lib/motion'

// Capas desenhadas que abrem a página: Employee CRUD, Posie e LiterAlura.
const showcase = [
  { id: 3, className: 'left-0 top-10 -rotate-6' },
  { id: 6, className: 'left-[30%] top-0 rotate-2 z-raised' },
  { id: 10, className: 'right-0 top-12 rotate-[8deg]' },
]

/** Decorativa: os mesmos projetos aparecem na lista, com título e link. */
function Showcase() {
  return (
    <motion.div
      className="relative h-52 sm:h-72 w-full max-w-[520px] mx-auto"
      aria-hidden="true"
      variants={support}
      initial="hidden"
      animate="show"
    >
      {showcase.map(({ id, className }) => (
        <div
          key={id}
          className={`absolute w-[40%] aspect-square rounded-[24px] overflow-hidden border-4 border-brand-paper shadow-[0_10px_30px_rgba(58,15,38,0.18)] ${className}`}
        >
          <ProjectCover id={id} />
        </div>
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
            transition={{ duration: 0.6, ease: easeOut }}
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
            <motion.div
              key={project.id}
              className={
                project.size === 'large' ? 'col-span-12 lg:col-span-8' : 'col-span-12 lg:col-span-4'
              }
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: easeOut }}
            >
              <ProjectCard
                project={project}
                to={projectDetails[project.id] ? `/projects/${project.id}` : undefined}
                imageHeight="h-56 md:h-[21rem]"
                titleClassName="text-[1.35rem]"
                priority={i === 0}
                className="h-full"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
