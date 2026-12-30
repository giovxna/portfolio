/**
 * Pílula lilás usada nas tags de projeto.
 * Aceita `as` para renderizar como <li> dentro de listas.
 */
export default function Chip({ as: Tag = 'span', children, className = '', ...props }) {
  return (
    <Tag
      // whitespace-nowrap mantém o rótulo inteiro numa linha; quem reflui é a
      // coleção, que já é flex-wrap. Um chip quebrado em duas linhas dentro da
      // própria pílula é pior que a lista quebrar.
      className={`inline-block whitespace-nowrap bg-brand-lilac px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-violet ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
