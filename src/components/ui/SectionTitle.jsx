import { forwardRef } from 'react'

/**
 * Título das seções (Sobre mim, Projetos, Experiência, Outros Projetos).
 */
const SectionTitle = forwardRef(function SectionTitle({ children, className = '', ...props }, ref) {
  return (
    <h2
      ref={ref}
      className={`text-[clamp(1.8rem,3.8vw,2.6rem)] font-bold tracking-[-0.035em] leading-[1.08] ${className}`}
      {...props}
    >
      {children}
    </h2>
  )
})

export default SectionTitle
