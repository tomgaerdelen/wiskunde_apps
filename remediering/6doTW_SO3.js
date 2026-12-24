REM_REGISTREER({
  klas: '6doTW', id: 'SO3', titel: 'SO 3 Verloop van exp- en log-functies',
  leerstof: 'Verloop van een log-functie (domein, nulwaarde, asymptoten via limieten, extremum) en parameters bepalen.',
  vragen: [
    { id: 'q1', onderwerp: 'Domein en nulwaarde', pt: 2, opgave: 'Gegeven: $f(x)=\\dfrac{2-\\ln x}{x}$.',
      velden: [
        { type: 'interval', label: '$\\text{dom } f=$', ok: ']0,+inf[' },
        { type: 'getal', label: 'Nulwaarde (exact): $x=$', ok: 'e^2', check: { waarde: 'e^2' } }
      ],
      uitwerking: '$\\ln x$ bestaat voor $x>0$: $\\text{dom } f=\\mathopen{]}0,\\,+\\infty\\mathclose{[}$\n$2-\\ln x=0 \\iff \\ln x=2 \\iff x=e^2$' },
    { id: 'q2', onderwerp: 'Asymptoten via limieten', pt: 2, opgave: 'Nog steeds $f(x)=\\dfrac{2-\\ln x}{x}$.',
      velden: [
        { type: 'getal', label: '$\\displaystyle\\lim_{x\\underset{>}{\\to} 0} f(x)=$', ok: 'inf', symbolen: ['∞', '-∞'], hulp: 'Typ ∞ of -∞ (of een getal).', check: { lim: { f: '(2-ln(x))/x', a: 0, kant: '+' } } },
        { type: 'getal', label: '$\\displaystyle\\lim_{x\\to +\\infty} f(x)=$', ok: '0', check: { lim: { f: '(2-ln(x))/x', a: 'inf' } } }
      ],
      tip: 'Voor $x\\underset{>}{\\to} 0$: schrijf als product $(2-\\ln x)\\cdot\\frac{1}{x}$. Voor $x\\to+\\infty$: l\'Hôpital.',
      uitwerking: '$\\displaystyle\\lim_{x\\underset{>}{\\to} 0}(2-\\ln x)\\cdot\\frac{1}{x}=(+\\infty)\\cdot(+\\infty)=+\\infty$: V.A. $x=0$\n$\\displaystyle\\lim_{x\\to+\\infty}\\frac{2-\\ln x}{x}$ ($\\frac{-\\infty}{\\infty}$), H: $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{-\\frac{1}{x}}{1}=0$: H.A. $y=0$' },
    { id: 'q3', onderwerp: 'Extremum', pt: 3, opgave: 'Nog steeds $f(x)=\\dfrac{2-\\ln x}{x}$. Bepaal het extremum (exact).',
      velden: [
        { type: 'getal', label: '$x=$', ok: 'e^3', check: { waarde: 'e^3' } },
        { type: 'getal', label: '$y=$', ok: '-e^(-3)', check: { waarde: '(2-3)/e^3' } },
        { type: 'kies', label: 'Soort:', opties: ['maximum', 'minimum'], ok: 'minimum' }
      ],
      uitwerking: '$f\'(x)=\\dfrac{-\\frac{1}{x}\\cdot x-(2-\\ln x)}{x^2}=\\dfrac{\\ln x-3}{x^2}$\n$f\'(x)=0 \\iff x=e^3$; $f\'$: $-$ ervoor, $+$ erna: MIN\n$f(e^3)=\\dfrac{2-3}{e^3}=-\\dfrac{1}{e^3}$' },
    { id: 'q5', onderwerp: 'Parameters bepalen', pt: 3, opgave: 'De functie $f(x)=a\\,x\\,e^{bx}$ heeft een maximum in het punt $(1,2)$. Bepaal $a$ en $b$ (exact).',
      velden: [
        { type: 'getal', label: '$b=$', ok: '-1' },
        { type: 'getal', label: '$a=$', ok: '2e', check: { waarde: '2*e' } }
      ],
      tip: 'Gebruik twee voorwaarden: $f\'(1)=0$ en $f(1)=2$.',
      uitwerking: '$f\'(x)=a\\,e^{bx}(1+bx)$\n$f\'(1)=0 \\iff 1+b=0 \\iff b=-1$\n$f(1)=2 \\iff a\\,e^{-1}=2 \\iff a=2e$' }
  ]
});
