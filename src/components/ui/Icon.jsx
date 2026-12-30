/**
 * Ícones SVG no lugar dos glifos de texto (✦ → ↗ ↓) que estavam sendo usados
 * como ícones. Glifo de texto depende da fonte, não aceita token de tamanho e,
 * pior, é anunciado pelo leitor de tela: todo Badge lia "estrela de quatro
 * pontas" antes do rótulo.
 *
 * Por padrão todo ícone é decorativo (aria-hidden). Quem precisa de um ícone
 * com significado passa `title`, e aí ele recebe role="img" + <title>.
 */

const paths = {
  // ✦ — marcador da marca (sólido, como o glifo original)
  star: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2.5l2.1 6.3a1 1 0 0 0 .6.63L21 11.5l-6.3 2.07a1 1 0 0 0-.6.63L12 20.5l-2.1-6.3a1 1 0 0 0-.6-.63L3 11.5l6.3-2.07a1 1 0 0 0 .6-.63L12 2.5z"
    />
  ),
  // → — avançar / CTA
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  // ↗ — link externo
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  // ↓ — estado do acordeão
  chevronDown: <path d="m6 9 6 6 6-6" />,
  // ← — volta para a listagem
  arrowLeft: (
    <>
      <path d="M20 12H5" />
      <path d="m11 18-6-6 6-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7.5 8.5 5.5 8.5-5.5" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.26 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12 24 5.73 18.27.5 12 .5z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
    />
  ),
}

export default function Icon({ name, className = 'w-4 h-4', title, strokeWidth = 1.7 }) {
  const decorative = !title

  return (
    <svg
      viewBox="0 0 24 24"
      className={`flex-shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
