import { Link } from 'react-router-dom'
import { featuredProjects, projectDetails } from '../../data/projects'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import Icon from '../ui/Icon'

export default function ProjectsSection() {
  return (
    <section id="projects" className="max-w-[1080px] mx-auto px-5 sm:px-6 py-12 md:py-20">
      <div className="flex justify-between items-end gap-4 mb-6 md:mb-8">
        <SectionTitle>Projetos</SectionTitle>
        <Reveal order={1} y={12} className="shrink-0">
          <Link
            to="/projects"
            className="arrow-right link link-line is-on inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-text-light hover:text-brand-violet"
          >
            Ver todos
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>

      {/* o primeiro ocupa a largura toda; os outros dividem a linha de baixo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 md:gap-y-14">
        {featuredProjects.map((project, i) => (
          <Reveal
            key={project.id}
            className={i === 0 ? 'md:col-span-2' : ''}
            order={i === 2 ? 1 : 0}
            y={28}
          >
            <ProjectCard
              project={project}
              to={projectDetails[project.id] ? `/projects/${project.id}` : undefined}
              imageHeight={i === 0 ? 'aspect-video md:w-[58%] md:mb-0' : 'aspect-[3/2]'}
              titleClassName={i === 0 ? 'text-[1.4rem] md:text-[2rem]' : 'text-[1.4rem]'}
              className={i === 0 ? 'md:flex-row md:items-center md:gap-10' : ''}
              priority={i === 0}
            />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
