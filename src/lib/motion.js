/**
 * Movimento do site num lugar só. Antes cada seção repetia o mesmo
 * fade de 40px em 0,8s, e o conteúdo ficava invisível tempo demais.
 *
 * A regra agora: a abertura de cada página se move, o resto já está lá.
 * lead = o título; support = o que o acompanha; fade = decoração.
 */
export const easeOut = [0.23, 1, 0.32, 1]

export const lead = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

export const support = {
  hidden: { opacity: 0, y: 8 },
  show: (delay = 0.08) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: easeOut },
  }),
}

export const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: easeOut } },
}
