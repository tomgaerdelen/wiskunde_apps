REM_REGISTREER({
  klas: '6doTW', id: 'SO2', titel: 'SO 2 Regel van de l\'Hôpital',
  leerstof: 'De regel van de l\'Hôpital bij $\\frac{0}{0}$, $\\infty-\\infty$ herschrijven en de vorm $1^\\infty$ via $e^{\\ln\\ldots}$.',
  vragen: [
    { id: 'q11', onderwerp: '$\\frac{0}{0}$ (twee keer l’Hôpital)', pt: 3, opgave: 'Bereken: $\\displaystyle\\lim_{x\\to 0}\\dfrac{e^{5x}-1-5x}{x^2}$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '25/2', check: { lim: { f: '(e^(5x)-1-5x)/x^2', a: 0.001 } } }
      ],
      uitwerking: '$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to 0}\\dfrac{5e^{5x}-5}{2x}$\n$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to 0}\\dfrac{25e^{5x}}{2}=\\dfrac{25}{2}$' },
    { id: 'q12', onderwerp: '$\\infty-\\infty$', pt: 3, opgave: 'Bereken: $\\displaystyle\\lim_{x\\to 0}\\left(\\dfrac{1}{x}-\\dfrac{2}{e^{2x}-1}\\right)$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '1', check: { lim: { f: '1/x-2/(e^(2x)-1)', a: 0.001 } } }
      ],
      tip: 'Maak eerst gelijknamig.',
      uitwerking: '$\\infty-\\infty$: zet op één breuk.\n$\\displaystyle\\lim_{x\\to 0}\\dfrac{e^{2x}-1-2x}{x(e^{2x}-1)}$\n$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to 0}\\dfrac{2e^{2x}-2}{e^{2x}-1+2x\\,e^{2x}}$\n$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to 0}\\dfrac{4e^{2x}}{2e^{2x}+2e^{2x}+4x\\,e^{2x}}=\\dfrac{4}{4}=1$' },
    { id: 'q13', onderwerp: '$1^\\infty$', pt: 3, opgave: 'Bereken (exact): $\\displaystyle\\lim_{x\\to +\\infty}\\left(1-\\dfrac{5}{x}\\right)^{2x}$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: 'e^(-10)', hulp: 'Typ een macht van e met de knop ^.', tol: 1e-09 }
      ],
      tip: 'Schrijf $u^v=e^{v\\ln u}$ en bereken de limiet van de exponent.',
      uitwerking: '$1^\\infty$: $\\displaystyle\\lim_{x\\to+\\infty}e^{2x\\ln\\left(1-\\frac{5}{x}\\right)}$\nExponent ($\\infty\\cdot 0$): $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{2\\ln\\left(1-\\frac{5}{x}\\right)}{\\frac{1}{x}}$\n$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{2\\cdot\\frac{1}{1-\\frac{5}{x}}\\cdot\\frac{5}{x^2}}{-\\frac{1}{x^2}}=\\lim_{x\\to+\\infty}\\dfrac{-10}{1-\\frac{5}{x}}=-10$\nDe limiet is $e^{-10}$.' }
  ]
});
