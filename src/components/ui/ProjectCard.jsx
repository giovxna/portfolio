import { Link } from 'react-router-dom'
import Chip from './Chip'
import ProjectCover from './ProjectCover'
import Icon from './Icon'

/**
 * Card de projeto usado na home, na listagem e no rodapé da página de detalhe.
 * Recebe `to` quando o projeto tem página própria: nesse caso o card inteiro
 * vira link, e por isso a chamada "Ver Projeto" é um span, não outro link.
 *
 * Sem moldura branca: a capa encosta no fundo e carrega a cor sozinha.
 * A entrada é animada por fora, num wrapper: o framer-motion deixa
 * `transform: none` inline no elemento, e isso anulava o hover daqui.
 */
export default function ProjectCard({
  project,
  to,
  imageHeight = 'h-60 md:h-80',
  titleClassName = 'text-[1.4rem]',
  showAction = true,
  className = '',
  priority = false,
  ...props
}) {
  const Wrapper = to ? Link : 'div'

  return (
    <Wrapper
      {...(to ? { to } : {})}
      className={`group flex flex-col rounded-[28px] md:rounded-[32px] ${className}`}
      {...props}
    >
      {/* as capas são 16:9 e têm texto: no celular mantêm a proporção para não cortar */}
      <div
        className={`rounded-[28px] md:rounded-[32px] overflow-hidden ${imageHeight} ${project.image ? 'max-md:h-auto max-md:aspect-video' : ''} mb-5 bg-brand-mist flex-shrink-0 transition-transform duration-200 ease-out-strong group-hover:-translate-y-1.5 group-active:translate-y-0`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            // a capa do primeiro card é LCP: carrega eager; o resto é abaixo da dobra
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover object-[center_15%] transition-transform duration-500 ease-out-strong group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectCover id={project.id} fallback={project.imageFallback} />
        )}
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-2">
          <h3 className={`${titleClassName} font-bold tracking-[-0.03em] leading-tight`}>
            {project.title}
          </h3>
          <Chip>{project.tag}</Chip>
        </div>
        <p className="text-text-light text-[0.95rem] leading-relaxed max-w-[60ch] text-pretty">
          {project.description}
        </p>

        {showAction && to && (
          <span className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-text-main mt-4">
            Ver Projeto
            <span className="w-8 h-8 rounded-full bg-brand-lime flex items-center justify-center transition-[background-color,transform,color] duration-200 group-hover:bg-brand-cherry group-hover:text-white group-hover:-rotate-45 group-hover:scale-110">
              <Icon name="arrowRight" className="w-4 h-4" strokeWidth="2" />
            </span>
          </span>
        )}
      </div>
    </Wrapper>
  )
}
