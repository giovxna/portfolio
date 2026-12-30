/**
 * Capas desenhadas para os projetos sem captura de tela. Backend não tem tela
 * para fotografar, então cada capa mostra o que o projeto faz: o QR Code do
 * Qreate é real e abre o repositório, o Employee CRUD mostra as três camadas.
 *
 * São decorativas (aria-hidden): título e descrição já vêm em texto ao lado.
 */

// QR Code versão 3, correção M: https://github.com/giovxna/qreate
const QR_PATH =
  'M0 0h7v1h-7zM8 0h2v1h-2zM13 0h3v1h-3zM19 0h2v1h-2zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM12 2h1v1h-1zM16 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM14 3h2v1h-2zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h2v1h-2zM14 4h1v1h-1zM16 4h1v1h-1zM18 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h2v1h-2zM13 5h1v1h-1zM15 5h2v1h-2zM19 5h2v1h-2zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM10 7h3v1h-3zM15 7h3v1h-3zM20 7h1v1h-1zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM9 8h2v1h-2zM12 8h2v1h-2zM15 8h4v1h-4zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h2v1h-2zM0 9h4v1h-4zM7 9h1v1h-1zM9 9h3v1h-3zM13 9h3v1h-3zM17 9h4v1h-4zM22 9h3v1h-3zM28 9h1v1h-1zM0 10h2v1h-2zM5 10h4v1h-4zM11 10h3v1h-3zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h2v1h-2zM2 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM12 11h1v1h-1zM16 11h1v1h-1zM20 11h3v1h-3zM24 11h1v1h-1zM28 11h1v1h-1zM3 12h1v1h-1zM5 12h2v1h-2zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h2v1h-2zM17 12h1v1h-1zM25 12h2v1h-2zM0 13h1v1h-1zM3 13h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM11 13h2v1h-2zM14 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM22 13h1v1h-1zM26 13h3v1h-3zM0 14h1v1h-1zM2 14h1v1h-1zM6 14h4v1h-4zM12 14h2v1h-2zM19 14h2v1h-2zM22 14h1v1h-1zM26 14h3v1h-3zM1 15h3v1h-3zM7 15h1v1h-1zM9 15h1v1h-1zM11 15h2v1h-2zM14 15h3v1h-3zM19 15h6v1h-6zM27 15h1v1h-1zM3 16h5v1h-5zM10 16h1v1h-1zM14 16h1v1h-1zM19 16h2v1h-2zM24 16h2v1h-2zM27 16h1v1h-1zM1 17h1v1h-1zM3 17h2v1h-2zM14 17h2v1h-2zM17 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM0 18h1v1h-1zM4 18h3v1h-3zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h4v1h-4zM17 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM26 18h1v1h-1zM3 19h3v1h-3zM8 19h2v1h-2zM11 19h4v1h-4zM16 19h3v1h-3zM22 19h3v1h-3zM26 19h1v1h-1zM1 20h2v1h-2zM4 20h1v1h-1zM6 20h4v1h-4zM12 20h3v1h-3zM17 20h2v1h-2zM20 20h7v1h-7zM8 21h1v1h-1zM10 21h1v1h-1zM16 21h1v1h-1zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM8 22h1v1h-1zM14 22h1v1h-1zM16 22h2v1h-2zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h2v1h-2zM11 23h1v1h-1zM13 23h2v1h-2zM16 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h2v1h-2zM27 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM9 24h2v1h-2zM15 24h1v1h-1zM17 24h1v1h-1zM20 24h5v1h-5zM26 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h4v1h-4zM15 25h5v1h-5zM21 25h1v1h-1zM23 25h3v1h-3zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h4v1h-4zM13 26h1v1h-1zM17 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM11 27h1v1h-1zM13 27h1v1h-1zM15 27h2v1h-2zM18 27h1v1h-1zM20 27h2v1h-2zM23 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h3v1h-3zM12 28h3v1h-3zM18 28h5v1h-5zM27 28h1v1h-1z'

function Qreate() {
  return (
    <>
      <rect x="75" y="25" width="250" height="250" rx="24" className="fill-white" />
      <path
        d={QR_PATH}
        transform="translate(98.5 48.5) scale(7)"
        shapeRendering="crispEdges"
        className="fill-brand-mandarin"
      />
    </>
  )
}

function EmployeeCrud() {
  // de baixo para cima, para a camada de cima cobrir a de baixo
  const layers = [
    { label: 'Communication', y: 218, className: 'fill-brand-lime' },
    { label: 'Application', y: 146, className: 'fill-brand-lime' },
    { label: 'API', y: 74, className: 'fill-brand-paper' },
  ]

  return layers.map(({ label, y, className }) => (
    <g key={label}>
      <path
        d={`M40 ${y}v12l160 52 160-52v-12z`}
        className={className}
        style={{ filter: 'brightness(0.78)' }}
      />
      <path d={`M200 ${y - 52}l160 52-160 52-160-52z`} className={className} />
      <text
        x="200"
        y={y + 14}
        textAnchor="middle"
        className="fill-text-main text-[22px] font-semibold"
      >
        {label}
      </text>
    </g>
  ))
}

function EcoInfo() {
  // 100 pontos, 30 em destaque: o dado que abre o estudo de caso
  return (
    <>
      <text x="0" y="150" className="fill-brand-mandarin text-[76px] font-bold tracking-tight">
        30%
      </text>
      <text x="3" y="184" className="fill-text-main text-[20px] font-medium">
        descartam
      </text>
      <text x="3" y="210" className="fill-text-main text-[20px] font-medium">
        errado
      </text>
      {Array.from({ length: 100 }, (_, i) => (
        <circle
          key={i}
          cx={190 + (i % 10) * 22}
          cy={51 + Math.floor(i / 10) * 22}
          r="7.5"
          className={i < 30 ? 'fill-brand-mandarin' : 'fill-brand-paper'}
        />
      ))}
    </>
  )
}

function Posie() {
  // as três partes de um JWT, separadas por ponto como no token
  return (
    <g className="text-[62px] font-bold tracking-tight">
      <text x="42" y="100" className="fill-brand-lime">
        header.
      </text>
      <text x="42" y="168" className="fill-brand-lilac">
        payload.
      </text>
      <text x="42" y="236" className="fill-brand-paper">
        signature
      </text>
    </g>
  )
}

function CaseEconomia() {
  const cells = ['Leitura da base', 'Limpeza', 'Visualizações', 'Conclusões']

  return cells.map((label, i) => (
    <g key={label}>
      <rect x="40" y={24 + i * 65} width="320" height="54" rx="14" className="fill-brand-paper" />
      {/* numeração das células do notebook: a ordem é o argumento do projeto */}
      <text x="60" y={58 + i * 65} className="fill-text-light font-mono text-[20px]">
        [{i + 1}]
      </text>
      <text x="110" y={58 + i * 65} className="fill-text-main text-[21px] font-semibold">
        {label}
      </text>
    </g>
  ))
}

function Categoriza() {
  // dois documentos com formatos diferentes na mesma coleção
  const docs = [
    { x: 14, y: 34, name: 'livro', fields: ['autor', 'páginas', 'idioma', 'editora'] },
    { x: 208, y: 80, name: 'tênis', fields: ['tamanho', 'cor'] },
  ]

  return docs.map(({ x, y, name, fields }) => (
    <g key={name} transform={`translate(${x} ${y})`}>
      <rect width="178" height={86 + fields.length * 34} rx="20" className="fill-brand-paper" />
      <text x="22" y="44" className="fill-text-main text-[28px] font-bold">
        {name}
      </text>
      {fields.map((field, i) => (
        <text key={field} x="22" y={84 + i * 34} className="fill-text-light font-mono text-[20px]">
          {field}
        </text>
      ))}
    </g>
  ))
}

function LiterAlura() {
  const books = [
    {
      title: 'Dom Casmurro',
      w: 62,
      h: 218,
      spine: 'fill-brand-mandarin',
      text: 'fill-brand-paper',
    },
    { title: 'Emma', w: 46, h: 172, spine: 'fill-brand-lime', text: 'fill-text-main' },
    {
      title: 'Frankenstein',
      w: 70,
      h: 236,
      spine: 'fill-brand-mandarin',
      text: 'fill-brand-paper',
    },
    { title: 'Drácula', w: 54, h: 194, spine: 'fill-brand-lime', text: 'fill-text-main' },
    { title: 'Moby Dick', w: 60, h: 208, spine: 'fill-white', text: 'fill-text-main' },
  ]
  const starts = books.map((_, i) => 46 + books.slice(0, i).reduce((sum, b) => sum + b.w + 4, 0))

  return (
    <>
      {books.map(({ title, w, h, spine, text }, i) => (
        <g key={title} transform={`translate(${starts[i]} ${266 - h})`}>
          <rect width={w} height={h} rx="5" className={spine} />
          <text
            transform={`translate(${w / 2 + 7} ${h - 20}) rotate(-90)`}
            className={`${text} text-[21px] font-semibold`}
          >
            {title}
          </text>
        </g>
      ))}
      <rect x="20" y="266" width="360" height="8" rx="4" className="fill-brand-mandarin" />
    </>
  )
}

const covers = {
  2: { Art: Qreate, bg: 'bg-brand-lime' },
  3: { Art: EmployeeCrud, bg: 'bg-brand-lavender' },
  4: { Art: EcoInfo, bg: 'bg-brand-lime' },
  6: { Art: Posie, bg: 'bg-brand-violet' },
  7: { Art: CaseEconomia, bg: 'bg-brand-lime' },
  9: { Art: Categoriza, bg: 'bg-brand-lime' },
  10: { Art: LiterAlura, bg: 'bg-brand-lavender' },
}

/** `fallback` é o texto exibido quando o projeto ainda não tem desenho próprio. */
export default function ProjectCover({ id, fallback }) {
  const cover = covers[id]

  if (!cover) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-brand-lavender text-xl font-semibold text-text-main">
        {fallback}
      </div>
    )
  }

  const { Art, bg } = cover

  return (
    <div className={`h-full w-full p-4 md:p-6 ${bg}`} aria-hidden="true">
      <svg viewBox="0 0 400 300" className="h-full w-full" focusable="false">
        <Art />
      </svg>
    </div>
  )
}
