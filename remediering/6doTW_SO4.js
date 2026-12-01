REM_REGISTREER({
  klas: '6doTW', id: 'SO4', titel: 'SO 4 Goniometrische functies',
  leerstof: 'Goniometrische functies: $\\lim\\frac{\\sin x}{x}=1$, afgeleide, periode, extrema.',
  vragen: [
    { id: 'q11', onderwerp: 'Limiet', pt: 2, opgave: 'Bereken zonder afgeleiden: $\\displaystyle\\lim_{x\\to 0}\\dfrac{\\sin 7x}{\\tan 2x}$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '7/2', check: { lim: { f: 'sin(7x)/tan(2x)', a: 0.0001 } } }
      ],
      tip: 'Gebruik $\\displaystyle\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1$ in teller en noemer.',
      uitwerking: '$\\displaystyle\\lim_{x\\to 0}\\dfrac{\\sin 7x}{\\sin 2x}\\cdot\\cos 2x=\\lim_{x\\to 0}\\dfrac{\\sin 7x}{7x}\\cdot\\dfrac{2x}{\\sin 2x}\\cdot\\dfrac{7}{2}\\cdot\\cos 2x$\n$=1\\cdot 1\\cdot\\dfrac{7}{2}\\cdot 1=\\dfrac{7}{2}$' },
    { id: 'q4', onderwerp: 'Productregel', pt: 2, opgave: 'Bereken: $D\\left(x^2\\cos 2x\\right)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '2x*cos(2x)-2x^2*sin(2x)', check: { afgVan: 'x^2*cos(2x)' } }
      ],
      uitwerking: '$2x\\cos 2x+x^2\\cdot(-\\sin 2x)\\cdot 2=2x\\cos 2x-2x^2\\sin 2x$' },
    { id: 'q6', onderwerp: 'Periode', pt: 1, opgave: 'Bepaal de periode van $f(x)=\\sin 2x+\\cos 3x$. Typ exact (bv. 3pi/4).',
      velden: [
        { type: 'getal', label: '$p=$', ok: '2pi', check: { waarde: '2*pi' } }
      ],
      tip: 'Periode van $\\sin 2x$ is $\\pi$, van $\\cos 3x$ is $\\frac{2\\pi}{3}$. Zoek het kleinste gemeenschappelijke veelvoud.',
      uitwerking: '$p_1=\\frac{2\\pi}{2}=\\pi$, $p_2=\\frac{2\\pi}{3}$\nkgv van $\\pi$ en $\\frac{2\\pi}{3}$: $2\\pi$ ($=2\\cdot\\pi=3\\cdot\\frac{2\\pi}{3}$)' },
    { id: 'q8', onderwerp: 'Extrema op een interval', pt: 5, opgave: 'Gegeven: $f(x)=2\\cos x+\\cos 2x$ op $[0\\,;\\,2\\pi]$.',
      velden: [
        { type: 'verz', label: 'Alle nulwaarden van $f\'$ in $[0\\,;\\,2\\pi]$ (exact, bv. pi/6):', ok: ['0', '2pi/3', 'pi', '4pi/3', '2pi'], check: { vgl: '-2sin(x)-2sin(2x)=0', bereik: [-0.01, 6.29] } },
        { type: 'getal', label: 'Absoluut minimum: $y=$', ok: '-3/2', check: { waarde: '2cos(2pi/3)+cos(4pi/3)' } }
      ],
      tip: '$f\'(x)=-2\\sin x-2\\sin 2x=-2\\sin x(1+2\\cos x)$.',
      uitwerking: '$f\'(x)=-2\\sin x-4\\sin x\\cos x=-2\\sin x(1+2\\cos x)$\n$\\sin x=0$: $x=0,\\pi,2\\pi$; $\\;\\cos x=-\\frac{1}{2}$: $x=\\frac{2\\pi}{3},\\frac{4\\pi}{3}$\n$f(0)=3$, $f(\\pi)=-1$, $f\\left(\\frac{2\\pi}{3}\\right)=f\\left(\\frac{4\\pi}{3}\\right)=-1-\\frac{1}{2}=-\\frac{3}{2}$\nAbsoluut minimum $-\\frac{3}{2}$' }
  ]
});
