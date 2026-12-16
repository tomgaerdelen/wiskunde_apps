REM_REGISTREER({
  klas: '6doTW', id: 'SO11', titel: 'SO 3 Splitsen en substitutie',
  leerstof: 'Fundamentele integralen, splitsen, substitutie en grenzen aanpassen (zonder laptop). Noteer de primitieven met + c.', sem: 2, minuten: 27,
  vragen: [
    { id: 'q1', onderwerp: 'Formules', pt: 1,
      opgave: 'Kies de juiste formule.',
      velden: [
        { type: 'mc', label: '• $\\displaystyle\\int\\dfrac{\\mathrm{d}x}{a^2+x^2}=$', ok: 0, opties: ['$\\dfrac1a\\,\\text{Bgtan}\\dfrac{x}{a}+c$', '$\\text{Bgtan}\\dfrac{x}{a}+c$', '$a\\,\\text{Bgtan}\\dfrac{x}{a}+c$', '$\\dfrac1a\\,\\text{Bgsin}\\dfrac{x}{a}+c$'], waarom: ['', 'Controleer door af te leiden: de factor voor Bgtan ontbreekt.', 'Leid af: je krijgt dan een factor te veel.', 'Bgsin hoort bij een wortel in de noemer.'] },
        { type: 'mc', label: '• $\\displaystyle\\int \\dfrac{\\mathrm{d}x}{\\sin^2x}=$', ok: 2, opties: ['$\\tan x+c$', '$\\cot x+c$', '$-\\cot x+c$', '$-\\dfrac{1}{\\sin x}+c$'], waarom: ['De afgeleide van $\\tan x$ is $\\dfrac{1}{\\cos^2x}$.', 'Let op het teken van de afgeleide van $\\cot x$.', '', 'Leid af: je krijgt $\\dfrac{\\cos x}{\\sin^2x}$.'] }
      ],
      tip: 'Controleer een formule door ze af te leiden.',
      uitwerking: '$\\displaystyle\\int\\dfrac{\\mathrm{d}x}{a^2+x^2}=\\dfrac1a\\,\\text{Bgtan}\\dfrac{x}{a}+c,\\ c\\in\\text{IR}$\n$\\displaystyle\\int\\dfrac{\\mathrm{d}x}{\\sin^2x}=-\\cot x+c,\\ c\\in\\text{IR}$' },
    { id: 'q2', onderwerp: 'Substitutie met een Bgtan', pt: 2,
      opgave: 'Bereken: $\\displaystyle\\int\\dfrac{x^2}{x^6+25}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'bgtan(x^3/5)/15', plusC: true, dom: [-2, 2], check: { primVan: 'x^2/(x^6+25)' } }
      ],
      tip: 'Schrijf $x^6$ als $(x^3)^2$ en stel $u=x^3$.',
      uitwerking: 'Stel $u=x^3$, $\\mathrm{d}u=3x^2\\,\\mathrm{d}x$.\n$\\displaystyle=\\dfrac13\\int\\dfrac{\\mathrm{d}u}{u^2+25}=\\dfrac13\\cdot\\dfrac15\\,\\text{Bgtan}\\dfrac{u}{5}+c$\n$=\\dfrac1{15}\\,\\text{Bgtan}\\dfrac{x^3}{5}+c,\\ c\\in\\text{IR}$' },
    { id: 'q3', onderwerp: 'Splitsen', pt: 2,
      opgave: 'Bereken (voor $x>0$): $\\displaystyle\\int\\dfrac{(\\sqrt{x}-2)^2}{x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'x-8sqrt(x)+4ln(abs(x))', plusC: true, dom: [0.4, 6], check: { primVan: '(sqrt(x)-2)^2/x' } }
      ],
      tip: 'Werk eerst het kwadraat uit en deel elke term door $x$.',
      uitwerking: '$\\dfrac{x-4\\sqrt x+4}{x}=1-4x^{-\\frac12}+\\dfrac4x$\n$\\displaystyle\\int\\left(1-4x^{-\\frac12}+\\dfrac4x\\right)\\mathrm{d}x=x-8\\sqrt x+4\\ln|x|+c,\\ c\\in\\text{IR}$' },
    { id: 'q4', onderwerp: 'Substitutie met goniometrie', pt: 2,
      opgave: 'Bereken: $\\displaystyle\\int\\dfrac{\\sin 2x}{\\sqrt{4+\\sin^2x}}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: '2sqrt(4+sin(x)^2)', plusC: true, dom: [-3, 3], check: { primVan: 'sin(2x)/sqrt(4+sin(x)^2)' }, hulp: 'Typ sin²x als sin(x)^2.' }
      ],
      tip: 'Wat is de afgeleide van $\\sin^2x$? Vergelijk die met de teller.',
      uitwerking: 'Stel $u=4+\\sin^2x$, $\\mathrm{d}u=2\\sin x\\cos x\\,\\mathrm{d}x=\\sin 2x\\,\\mathrm{d}x$.\n$\\displaystyle\\int u^{-\\frac12}\\,\\mathrm{d}u=2\\sqrt u+c=2\\sqrt{4+\\sin^2x}+c,\\ c\\in\\text{IR}$' },
    { id: 'q5', onderwerp: 'Grenzen aanpassen', pt: 3,
      opgave: 'Bereken met aangepaste grenzen: $\\displaystyle\\int_1^{e^3}\\dfrac{\\mathrm{d}x}{x\\sqrt{1+\\ln x}}$',
      velden: [
        { type: 'getal', label: 'Stel $u=1+\\ln x$. Nieuwe ondergrens:', ok: '1', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Nieuwe bovengrens:', ok: '4', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'De integraal is', ok: '2', check: { integraal: { f: '1/sqrt(x)', a: 1, b: 4 } }, hulp: 'Typ een getal.' }
      ],
      tip: '$\\mathrm{d}u=\\dfrac{\\mathrm{d}x}{x}$. Vul $x=1$ en $x=e^3$ in $u=1+\\ln x$ in en keer niet terug naar $x$.',
      uitwerking: 'Stel $u=1+\\ln x$, $\\mathrm{d}u=\\dfrac{\\mathrm{d}x}{x}$.\n$x=1$ wordt $u=1$\n$x=e^3$ wordt $u=4$\n$\\displaystyle\\int_1^4 u^{-\\frac12}\\,\\mathrm{d}u=\\left[2\\sqrt u\\right]_1^4=4-2=2$' }
  ]
});
