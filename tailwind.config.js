export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // hover só em quem tem ponteiro: no toque ele disparava no tap e ficava preso
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      transitionTimingFunction: {
        // mesma curva de src/lib/motion.js
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        // passa um tiquinho do ponto e volta: botões e setas (mesma do .btn)
        spring: 'cubic-bezier(0.3, 1.35, 0.5, 1)',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // mono de verdade: habilita algarismos alinhados nas colunas de período
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        // Lima nos blocos, violeta em títulos e botões, mandarim só em desenho
        // e bolinha: em texto pequeno ele não tem contraste.
        // violet é o lavender escurecido, para dar leitura sobre papel e lima.
        'brand-paper': '#FDFEF6',
        'brand-lime': '#DBF58A',
        'brand-lavender': '#8F77EF',
        'brand-lilac': '#DDD5FC',
        'brand-violet': '#5638C8',
        'brand-mandarin': '#EB4B11',
        'text-main': '#21154F',
        'text-light': '#51477A',
        border: '#E3E3DC',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      zIndex: {
        // Escala declarada, no lugar dos valores avulsos 20 / 50 / 9998
        raised: '10',
        sticky: '40',
        header: '50',
        overlay: '60',
        skip: '70',
      },
    },
  },
  plugins: [],
}
