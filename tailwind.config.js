export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // hover só em quem tem ponteiro: no toque ele disparava no tap e ficava preso
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      transitionTimingFunction: {
        // mesma curva de src/lib/motion.js
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // mono de verdade: habilita algarismos alinhados nas colunas de período
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        // Creme de base, lima nos blocos, cereja em títulos e botões.
        // Texto corrido é ameixa: cereja sobre lima cansa em parágrafos.
        // mist é o mesmo lima, bem claro.
        'brand-paper': '#FEFFF2',
        'brand-lime': '#D0E86E',
        'brand-mist': '#F0F7CC',
        'brand-cherry': '#A31454',
        'text-main': '#3A0F26',
        'text-light': '#674458',
        border: '#E8E6D3',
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
