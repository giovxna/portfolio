/**
 * Movimento do site num lugar só. Antes cada seção repetia o mesmo
 * fade de 40px em 0,8s, e o conteúdo ficava invisível tempo demais.
 *
 * A regra agora: a abertura de cada página se move, e as seções abaixo sobem
 * de leve ao entrar na tela (ver ui/Reveal).
 * lead = o título; support = o que o acompanha; fade = decoração.
 */
export const easeOut = [0.25, 0.46, 0.45, 0.94]

export const lead = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
}

export const support = {
  hidden: { opacity: 0, y: 8 },
  show: (delay = 0.08) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: easeOut },
  }),
}

export const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeOut } },
}
