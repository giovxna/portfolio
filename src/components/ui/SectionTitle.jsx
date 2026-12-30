import Reveal from './Reveal'

/**
 * Título das seções (Sobre mim, Projetos, Experiência, Outros Projetos).
 */
export default function SectionTitle({ children, className = '', ...props }) {
  return (
    <Reveal
      as="h2"
      className={`text-[clamp(1.8rem,3.8vw,2.6rem)] font-bold tracking-[-0.035em] leading-[1.08] ${className}`}
      {...props}
    >
      {children}
    </Reveal>
  )
}
