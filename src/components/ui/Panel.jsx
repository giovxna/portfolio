const tones = {
  // sem fundo: o branco da página aparece
  paper: 'text-text-main',
  lime: 'bg-brand-lime text-text-main',
  violet: 'bg-brand-violet text-brand-paper',
}

/**
 * Bloco de ponta a ponta. Branco abre, lima apresenta e violeta fecha.
 */
export default function Panel({ as: Tag = 'section', tone, children, className = '', ...props }) {
  return (
    <Tag
      className={`mx-2 sm:mx-3 rounded-[20px] md:rounded-[28px] ${tones[tone]} ${className}`}
      {...props}
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-6">{children}</div>
    </Tag>
  )
}
