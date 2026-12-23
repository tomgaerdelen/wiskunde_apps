REM_REGISTREER({
  klas: '6doTW', id: 'SO12', titel: 'SO 4 Partiële integratie',
  leerstof: 'Partiële integratie: oppervlakte, cyclische partiële integratie en twee keer na elkaar (zonder laptop).', sem: 2, minuten: 28,
  vragen: [
    { id: 'q1', onderwerp: 'Oppervlakte met partiële integratie', pt: 3,
      opgave: 'Bereken de oppervlakte van het gebied tussen de grafiek van $f(x)=(2x+1)\\sin x$ en de $x$-as voor $x\\in[0,\\,\\pi]$.',
      fig: { x: [-0.5, 3.6], y: [-1, 6], krommen: [{ f: '(2x+1)*sin(x)' }], vlak: [{ f: '(2x+1)*sin(x)', van: 0, tot: 3.14159 }] },
      velden: [
        { type: 'mc', label: 'Welke keuze werkt het best?', ok: 0, opties: ['$u=2x+1$ en $\\mathrm{d}v=\\sin x\\,\\mathrm{d}x$', '$u=\\sin x$ en $\\mathrm{d}v=(2x+1)\\,\\mathrm{d}x$'], waarom: ['', 'Dan stijgt de graad van de veelterm en wordt de integraal moeilijker.'] },
        { type: 'getal', label: 'Oppervlakte:', ok: '2pi+2', check: { integraal: { f: '(2x+1)*sin(x)', a: 0, b: 'pi' } }, hulp: 'Exact: gebruik de knop π.' }
      ],
      tip: 'Is $f(x)\\geq 0$ op $[0,\\,\\pi]$? Kies voor $u$ de veelterm, dan wordt die bij afleiden eenvoudiger.',
      uitwerking: '$f(x)\\geq 0$ op $[0,\\,\\pi]$, dus $\\displaystyle A=\\int_0^{\\pi}(2x+1)\\sin x\\,\\mathrm{d}x$\nStel $u=2x+1$, $\\mathrm{d}v=\\sin x\\,\\mathrm{d}x$: $\\mathrm{d}u=2\\,\\mathrm{d}x$, $v=-\\cos x$.\n$A=\\left[-(2x+1)\\cos x\\right]_0^{\\pi}+\\displaystyle\\int_0^{\\pi}2\\cos x\\,\\mathrm{d}x$\n$=(2\\pi+1)-(-1)+\\left[2\\sin x\\right]_0^{\\pi}=2\\pi+2$' },
    { id: 'q2', onderwerp: 'Cyclische partiële integratie', pt: 4,
      opgave: 'Bereken: $\\displaystyle\\int e^{-2x}\\sin 5x\\,\\mathrm{d}x$. Gebruik twee keer partiële integratie.',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'e^(-2x)*(-2sin(5x)-5cos(5x))/29', plusC: true, dom: [-1, 1], check: { primVan: 'e^(-2x)*sin(5x)' }, hulp: 'Typ de exp. functie als e^(-2x).' }
      ],
      tip: 'Kies bij beide stappen dezelfde soort voor $u$ (bv. telkens de exp. functie). Na de tweede stap komt de beginintegraal $I$ terug: breng die naar het andere lid.',
      uitwerking: 'Stel $u=e^{-2x}$, $\\mathrm{d}v=\\sin 5x\\,\\mathrm{d}x$: $I=-\\dfrac15e^{-2x}\\cos 5x-\\dfrac25\\displaystyle\\int e^{-2x}\\cos 5x\\,\\mathrm{d}x$\nNog eens $u=e^{-2x}$, $\\mathrm{d}v=\\cos 5x\\,\\mathrm{d}x$: $I=-\\dfrac15e^{-2x}\\cos 5x-\\dfrac25\\left(\\dfrac15e^{-2x}\\sin 5x+\\dfrac25I\\right)$\n$\\iff\\dfrac{29}{25}I=-\\dfrac15e^{-2x}\\cos 5x-\\dfrac2{25}e^{-2x}\\sin 5x$\n$\\iff I=\\dfrac{e^{-2x}(-2\\sin 5x-5\\cos 5x)}{29}+c,\\ c\\in\\text{IR}$',
      les: 'Bij een product van een exp. functie en een goniom. functie komt de integraal na twee keer P.I. terug.' },
    { id: 'q3', onderwerp: 'Twee keer partiële integratie', pt: 3,
      opgave: 'Bereken: $\\displaystyle\\int x^2\\,e^{\\frac x2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'e^(x/2)*(2x^2-8x+16)', plusC: true, dom: [-3, 3], check: { primVan: 'x^2*e^(x/2)' }, hulp: 'Typ de exp. functie als e^(x/2).' }
      ],
      tip: 'Kies telkens $u$ = de veelterm, dan daalt de graad. $\\displaystyle\\int e^{\\frac x2}\\,\\mathrm{d}x=2e^{\\frac x2}+c$.',
      uitwerking: '$u=x^2$, $\\mathrm{d}v=e^{\\frac x2}\\,\\mathrm{d}x$: $v=2e^{\\frac x2}$\n$I=2x^2e^{\\frac x2}-\\displaystyle\\int 4x\\,e^{\\frac x2}\\,\\mathrm{d}x$\n$u=4x$: $I=2x^2e^{\\frac x2}-8x\\,e^{\\frac x2}+\\displaystyle\\int 8e^{\\frac x2}\\,\\mathrm{d}x$\n$=e^{\\frac x2}(2x^2-8x+16)+c,\\ c\\in\\text{IR}$' }
  ]
});
