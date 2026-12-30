import { motion } from 'framer-motion'
import { easeOut } from '../../lib/motion'

/**
 * Entrada suave quando o bloco aparece na tela, uma vez só.
 * `order` é a posição no grupo: o atraso cresce cada vez menos, para a
 * sequência parecer uma onda e o último item não ficar esperando.
 */
export default function Reveal({ as = 'div', order = 0, y = 20, children, ...props }) {
  const Tag = motion[as]

  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.8, delay: 0.12 * Math.sqrt(order), ease: easeOut }}
      {...props}
    >
      {children}
    </Tag>
  )
}
