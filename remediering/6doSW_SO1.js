REM_REGISTREER({
  klas: '6doSW', id: 'SO1', titel: 'SO 1 Limieten en afgeleide',
  leerstof: 'H8 limieten (0/0, getal/0 met LL en RL) en 9.1: gemiddelde verandering, afgeleide in een punt (definitie met $\\Delta x$), raaklijn.',
  vragen: [
    { id: 'q11', onderwerp: 'Limiet 0/0', pt: 2, opgave: 'Bereken: $\\displaystyle\\lim_{x\\to -4}\\dfrac{x^2+x-12}{x^2+4x}$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '7/4', check: { lim: { f: '(x^2+x-12)/(x^2+4x)', a: -4.0001 } } }
      ],
      tip: 'Ontbind teller en noemer en schrap de gemeenschappelijke factor.',
      uitwerking: '$\\dfrac{0}{0}$: ontbind teller en noemer.\n$\\displaystyle\\lim_{x\\to -4}\\dfrac{(x+4)(x-3)}{x(x+4)}=\\lim_{x\\to -4}\\dfrac{x-3}{x}=\\dfrac{-7}{-4}=\\dfrac{7}{4}$' },
    { id: 'q3', onderwerp: 'Getal/0: linker- en rechterlimiet', pt: 2, opgave: 'Gegeven: $f(x)=\\dfrac{2x}{x-1}$.',
      velden: [
        { type: 'getal', label: '$\\displaystyle\\lim_{x\\underset{<}{\\to} 1} f(x)=$', ok: '-inf', symbolen: ['∞', '-∞'], hulp: 'Typ ∞ of -∞ (of een getal).', check: { lim: { f: '2x/(x-1)', a: 1, kant: '-' } } },
        { type: 'getal', label: '$\\displaystyle\\lim_{x\\underset{>}{\\to} 1} f(x)=$', ok: 'inf', symbolen: ['∞', '-∞'], hulp: 'Typ ∞ of -∞ (of een getal).', check: { lim: { f: '2x/(x-1)', a: 1, kant: '+' } } }
      ],
      tip: 'Invullen geeft $\\frac{2}{0}$. Bepaal het teken van de noemer net links en net rechts van 1.',
      uitwerking: 'Invullen geeft $\\frac{2}{0}$: kijk naar het teken van de noemer.\nLinks van 1 is $x-1<0$, rechts van 1 is $x-1>0$ (de teller $2x$ is daar positief).\nLL: $\\displaystyle\\lim_{x\\underset{<}{\\to} 1}\\frac{2x}{x-1}=-\\infty$\nRL: $\\displaystyle\\lim_{x\\underset{>}{\\to} 1}\\frac{2x}{x-1}=+\\infty$\nDus $x=1$ is een V.A.' },
    { id: 'q6', onderwerp: 'Gemiddelde verandering', pt: 1, opgave: 'Bereken de gemiddelde verandering van $f(x)=x^2-3x$ over het interval $[1,\\,4]$.',
      velden: [
        { type: 'getal', label: '$\\dfrac{\\Delta y}{\\Delta x}=$', ok: '2', check: { waarde: '((16-12)-(1-3))/3' } }
      ],
      uitwerking: '$\\dfrac{\\Delta y}{\\Delta x}=\\dfrac{f(4)-f(1)}{4-1}=\\dfrac{4-(-2)}{3}=2$' },
    { id: 'q8', onderwerp: 'Afgeleide aflezen', pt: 1, opgave: 'De rechte is de raaklijn aan de grafiek van $f$ in het punt met $x=1$. Lees $f\'(1)$ af.',
      fig: { x: [-2, 5], y: [-3, 7], krommen: [{ f: '-x^2+4x-1' }], lijnen: [[-1, -2, 4, 8, '#c2410c']] },
      velden: [
        { type: 'getal', label: '$f\'(1)=$', ok: '2' }
      ],
      uitwerking: '$f\'(1)$ = rico van de raaklijn. De raaklijn gaat door $(0,0)$ en $(1,2)$:\n$\\text{rico}=\\dfrac{2-0}{1-0}=2$' },
    { id: 'q7', onderwerp: 'Afgeleide met de definitie', pt: 3, opgave: 'Gegeven: $f(x)=3x^2-x$.',
      velden: [
        { type: 'mc', label: 'Welke formule is de definitie van $f\'(2)$?', ok: 0, opties: ['$\\displaystyle\\lim_{\\Delta x\\to 0}\\frac{f(2+\\Delta x)-f(2)}{\\Delta x}$', '$\\displaystyle\\lim_{\\Delta x\\to 0}\\big(f(2+\\Delta x)-f(2)\\big)$', '$\\dfrac{f(2+\\Delta x)-f(2)}{\\Delta x}$', '$\\displaystyle\\lim_{\\Delta x\\to \\infty}\\frac{f(2+\\Delta x)-f(2)}{\\Delta x}$'], waarom: ['', 'Je moet nog delen door $\\Delta x$ (helling = $\\frac{\\Delta y}{\\Delta x}$).', 'Zonder limiet is dit enkel de gemiddelde verandering.', '$\\Delta x$ moet naar 0 gaan, niet naar oneindig.'] },
        { type: 'getal', label: '$f\'(2)=$', ok: '11' }
      ],
      tip: 'Werk $f(2+\\Delta x)=3(2+\\Delta x)^2-(2+\\Delta x)$ volledig uit, trek $f(2)=10$ af en deel door $\\Delta x$.',
      uitwerking: '$f(2+\\Delta x)-f(2)=3(4+4\\Delta x+\\Delta x^2)-2-\\Delta x-10=11\\Delta x+3\\Delta x^2$\n$f\'(2)=\\displaystyle\\lim_{\\Delta x\\to 0}\\frac{11\\Delta x+3\\Delta x^2}{\\Delta x}=\\lim_{\\Delta x\\to 0}(11+3\\Delta x)=11$' },
    { id: 'q9', onderwerp: 'Vergelijking van de raaklijn', pt: 2, opgave: 'Gegeven: $f(x)=x^3-2x$ en $f\'(2)=10$. Stel de vergelijking op van de raaklijn aan de grafiek van $f$ in $x=2$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '10x-16' }
      ],
      uitwerking: '$f(2)=8-4=4$, raakpunt $(2,4)$\n$t: y-f(a)=f\'(a)(x-a)$\n$y-4=10(x-2)$\n$y=10x-16$' }
  ]
});
