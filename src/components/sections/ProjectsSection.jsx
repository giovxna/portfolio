import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { featuredProjects, projectDetails } from '../../data/projects'
import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import Icon from '../ui/Icon'
import { easeOut } from '../../lib/motion'

export default function ProjectsSection() {
  return (
    <section id="projects" className="max-w-[1080px] mx-auto px-5 sm:px-6 py-12 md:py-20">
      <div className="flex justify-between items-end gap-4 mb-6 md:mb-8">
        <SectionTitle>Projetos</SectionTitle>
        <Link
          to="/projects"
          className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-text-light hover:text-text-main transition-colors border-b border-text-light hover:border-brand-cherry"
        >
          Ver todos
          <Icon name="arrowRight" className="w-4 h-4" />
        </Link>
      </div>

      {/* o primeiro ocupa a largura toda; os outros dividem a linha de baixo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 md:gap-y-14">
        {featuredProjects.map((project, i) => (
          <motion.div
            key={project.id}
            className={i === 0 ? 'md:col-span-2' : ''}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i === 2 ? 0.06 : 0, ease: easeOut }}
          >
            <ProjectCard
              project={project}
              to={projectDetails[project.id] ? `/projects/${project.id}` : undefined}
              imageHeight={i === 0 ? 'aspect-video md:w-[58%] md:mb-0' : 'aspect-[3/2]'}
              titleClassName={i === 0 ? 'text-[1.4rem] md:text-[2rem]' : 'text-[1.4rem]'}
              className={i === 0 ? 'md:flex-row md:items-center md:gap-10' : ''}
              priority={i === 0}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
