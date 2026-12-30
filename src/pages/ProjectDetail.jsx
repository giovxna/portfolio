import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projectDetails, allProjects } from '../data/projects'
import { MotionBadge } from '../components/ui/Badge'
import SectionTitle from '../components/ui/SectionTitle'
import ProjectCover from '../components/ui/ProjectCover'
import ProjectCard from '../components/ui/ProjectCard'
import Reveal from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import { fade, lead, support } from '../lib/motion'

/** Antes era um <Navigate> silencioso: a pessoa caía em /projects sem entender por quê. */
function NotFound() {
  return (
    <section className="max-w-[1080px] mx-auto px-5 sm:px-6 pt-16 md:pt-24 pb-24 text-center">
      <h1 className="text-[clamp(1.75rem,6vw,3rem)] font-bold tracking-[-0.035em] leading-tight mb-4">
        Projeto não encontrado
      </h1>
      <p className="text-text-light text-[1.05rem] leading-relaxed max-w-[460px] mx-auto mb-8">
        Esse link pode estar desatualizado ou o projeto saiu do ar. A listagem completa continua
        disponível.
      </p>
      <Link to="/projects" className="btn-pill inline-flex items-center gap-2">
        Ver todos os projetos
        <Icon name="arrowRight" className="w-[1.1em] h-[1.1em]" strokeWidth="2" />
      </Link>
    </section>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projectDetails[id]

  if (!project) return <NotFound />

  const naListagem = allProjects.find((p) => String(p.id) === id)
  const outros = allProjects.filter((p) => String(p.id) !== id && projectDetails[p.id]).slice(0, 2)

  return (
    <div className="max-w-[1080px] mx-auto px-5 sm:px-6">
      <motion.section className="pt-8 md:pt-12 pb-8 md:pb-10" initial="hidden" animate="show">
        {/* volta explícita para a listagem: só havia "Ver todos" no fim da página */}
        <motion.div variants={fade} className="mb-8">
          <Link
            to="/projects"
            className="arrow-left inline-flex items-center gap-2 py-2 text-sm font-semibold text-text-light hover:text-text-main transition-colors duration-500"
          >
            <Icon name="arrowLeft" className="w-4 h-4" />
            Todos os projetos
          </Link>
        </motion.div>

        <MotionBadge variants={fade} className="mb-8">
          {naListagem?.tag ?? 'Estudo de caso'}
        </MotionBadge>

        <motion.h1
          variants={lead}
          className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold tracking-[-0.035em] leading-[1.08] mb-4 text-balance max-w-[24ch]"
        >
          {project.title}
        </motion.h1>

        <motion.p
          variants={support}
          custom={0.08}
          className="text-base md:text-lg leading-relaxed max-w-[34em] mb-8 text-pretty"
        >
          {project.intro}
        </motion.p>

        {project.repo && (
          <motion.a
            variants={support}
            custom={0.14}
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="arrow-up inline-flex items-center gap-2 border border-brand-violet px-6 py-[0.7rem] rounded-full text-[0.9rem] font-semibold text-brand-violet hover:bg-brand-violet hover:text-brand-paper transition-colors duration-500 active:scale-[0.97] active:duration-150"
          >
            Ver no GitHub
            <Icon name="arrowUpRight" className="w-[1.1em] h-[1.1em]" strokeWidth="2" />
          </motion.a>
        )}
      </motion.section>

      <div
        // aspect-ratio reserva o espaço: a imagem sem dimensão refluía a página toda
        className={`rounded-[28px] md:rounded-[32px] overflow-hidden mb-12 md:mb-16 border border-border bg-brand-lavender ${
          project.mainImage ? 'aspect-[16/9]' : 'aspect-[4/3] md:aspect-[3/1]'
        }`}
      >
        {project.mainImage ? (
          <img
            src={project.mainImage}
            alt={`Captura de tela do projeto ${project.title}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        ) : (
          <ProjectCover id={id} fallback={project.imageFallback} />
        )}
      </div>

      <section className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 md:gap-16 mb-12 md:mb-20">
        <aside>
          <div className="bg-white rounded-[28px] md:rounded-[32px] p-6 md:p-8 border border-border md:sticky md:top-28">
            {Object.entries(project.info).map(([label, value]) => (
              <div key={label} className="mb-6 last:mb-0">
                <span className="block text-sm text-text-light mb-1">{label}</span>
                <span className="text-base font-medium text-text-main">{value}</span>
              </div>
            ))}
          </div>
        </aside>

        <article className="space-y-12">
          {project.sections.map((section) => (
            <Reveal key={section.title}>
              <h2 className="text-[clamp(1.3rem,2.1vw,1.6rem)] leading-tight tracking-[-0.03em] font-bold mb-4">
                {section.title}
              </h2>
              <p className="text-text-light text-base leading-[1.75]">{section.body}</p>
            </Reveal>
          ))}

          <Reveal>
            <h2 className="text-[clamp(1.3rem,2.1vw,1.6rem)] leading-tight tracking-[-0.03em] font-bold mb-4">
              Destaques
            </h2>
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-baseline gap-3 text-text-main font-medium">
                  <span className="text-text-main">
                    <span className="block w-1.5 h-1.5 rounded-full bg-brand-mandarin -translate-y-0.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        </article>
      </section>

      {project.gallery?.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 md:mb-20">
          {project.gallery.map((img, i) => (
            <div
              key={img}
              className={`rounded-[28px] md:rounded-[32px] overflow-hidden group border border-border aspect-[4/3] bg-brand-lavender ${
                i === 2 ? 'col-span-1 md:col-span-2' : ''
              }`}
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </section>
      )}

      {outros.length > 0 && (
        <section className="mb-12 md:mb-20">
          <div className="flex justify-between items-end gap-4 mb-6 md:mb-8">
            <SectionTitle>Outros Projetos</SectionTitle>
            <Link
              to="/projects"
              className="arrow-right inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-text-light hover:text-text-main transition-colors duration-500 border-b border-text-light hover:border-brand-violet"
            >
              Ver todos
              <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {outros.map((p, i) => (
              <Reveal key={p.id} order={i} y={28}>
                <ProjectCard
                  project={p}
                  to={`/projects/${p.id}`}
                  imageHeight="h-56 md:h-64"
                  showAction={false}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
