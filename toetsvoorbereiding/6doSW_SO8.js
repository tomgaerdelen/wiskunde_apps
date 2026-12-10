REM_REGISTREER({
  klas: '6doSW', id: 'SO8', titel: 'SO 2 Bepaalde integralen',
  leerstof: 'Bepaalde integralen berekenen met een primitieve (veeltermen, machten, 1/x, eˣ, sin en cos), eerst samenvoegen, en een parameter uit de gemiddelde waarde (zonder GeoGebra).', sem: 2, minuten: 20,
  vragen: [
    { id: 'q1', onderwerp: 'Parameter uit de gemiddelde waarde', pt: 2,
      opgave: 'De gemiddelde waarde van $f(x)=a\\sin x$ over het interval $\\left[0,\\,\\dfrac{\\pi}{2}\\right]$ is $\\dfrac{6}{\\pi}$. Bepaal $a$.',
      velden: [
        { type: 'getal', label: '$a=$', ok: '3', hulp: 'Typ een getal.' }
      ],
      tip: 'Gemiddelde waarde $=\\dfrac{1}{\\frac{\\pi}{2}-0}\\displaystyle\\int_0^{\\frac{\\pi}{2}} a\\sin x\\,\\mathrm{d}x$. Reken de integraal uit (met $a$ als onbekende) en stel het resultaat gelijk aan $\\dfrac{6}{\\pi}$.',
      uitwerking: '$f(c)=\\dfrac{1}{\\frac{\\pi}{2}-0}\\displaystyle\\int_0^{\\frac{\\pi}{2}}a\\sin x\\,\\mathrm{d}x$\n$=\\dfrac{2a}{\\pi}\\Big[-\\cos x\\Big]_0^{\\frac{\\pi}{2}}$\n$=\\dfrac{2a}{\\pi}\\left(\\left(-\\cos\\dfrac{\\pi}{2}\\right)-\\left(-\\cos 0\\right)\\right)$\n$=\\dfrac{2a}{\\pi}\\left(0+1\\right)=\\dfrac{2a}{\\pi}$\n$\\dfrac{2a}{\\pi}=\\dfrac{6}{\\pi}$\n$\\iff 2a=6$\n$\\iff a=3$\nAntwoord: $a=3$',
      les: 'De constante $a$ zet je voorop vóór je integreert.' },
    { id: 'q2', onderwerp: 'Eerst uitwerken', pt: 2,
      opgave: 'Bereken: $\\displaystyle\\int_1^2 (2x-1)^2\\,\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '13/3', check: { integraal: { f: '(2x-1)^2', a: 1, b: 2 } }, hulp: 'Exact: breuken met /.' }
      ],
      tip: 'Werk eerst het kwadraat uit: $(2x-1)^2=4x^2-4x+1$. Integreer dan term per term.',
      uitwerking: '$\\displaystyle\\int_1^2(2x-1)^2\\,\\mathrm{d}x=\\int_1^2\\left(4x^2-4x+1\\right)\\mathrm{d}x$\n$=\\left[\\dfrac{4x^3}{3}-2x^2+x\\right]_1^2$\n$=\\left(\\dfrac{32}{3}-8+2\\right)-\\left(\\dfrac{4}{3}-2+1\\right)$\n$=\\dfrac{14}{3}-\\dfrac{1}{3}$\n$=\\dfrac{13}{3}$' },
    { id: 'q3', onderwerp: 'Machten en 1/x', pt: 2,
      opgave: 'Bereken en vereenvoudig zo ver mogelijk: $\\displaystyle\\int_1^4 \\left(\\dfrac{1}{\\sqrt{x}}+\\dfrac{2}{x}\\right)\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '2+4ln(2)', check: { integraal: { f: '1/sqrt(x)+2/x', a: 1, b: 4 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' }
      ],
      tip: 'Schrijf $\\dfrac{1}{\\sqrt{x}}$ als macht: $x^{-\\frac{1}{2}}$. Een primitieve van $\\dfrac{1}{x}$ is $\\ln|x|$. Vereenvoudig op het einde $\\ln 4$.',
      uitwerking: '$\\displaystyle\\int_1^4\\left(x^{-\\frac{1}{2}}+\\dfrac{2}{x}\\right)\\mathrm{d}x$\n$=\\Big[2x^{\\frac{1}{2}}+2\\ln|x|\\Big]_1^4$\n$=\\left(2\\sqrt{4}+2\\ln 4\\right)-\\left(2\\sqrt{1}+2\\ln 1\\right)$\n$=\\left(4+2\\ln 4\\right)-\\left(2+0\\right)$\n$=2+2\\ln 4$\n$=2+4\\ln 2$',
      les: '$\\ln 1=0$ en $\\ln 4=\\ln 2^2=2\\ln 2$.' },
    { id: 'q4', onderwerp: 'Goniometrische functies', pt: 2,
      opgave: 'Bereken exact: $\\displaystyle\\int_{\\frac{\\pi}{3}}^{\\pi}\\left(3\\sin x-2\\cos x\\right)\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '9/2+sqrt(3)', check: { integraal: { f: '3sin(x)-2cos(x)', a: 'pi/3', b: 'pi' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ).' }
      ],
      tip: 'Een primitieve van $\\sin x$ is $-\\cos x$, van $\\cos x$ is het $\\sin x$. Zoek de waarden op de goniometrische cirkel: $\\cos\\pi=-1$.',
      uitwerking: '$\\displaystyle\\int_{\\frac{\\pi}{3}}^{\\pi}\\left(3\\sin x-2\\cos x\\right)\\mathrm{d}x$\n$=\\Big[-3\\cos x-2\\sin x\\Big]_{\\frac{\\pi}{3}}^{\\pi}$\n$=\\left(-3\\cos\\pi-2\\sin\\pi\\right)-\\left(-3\\cos\\dfrac{\\pi}{3}-2\\sin\\dfrac{\\pi}{3}\\right)$\n$=\\left(3-0\\right)-\\left(-\\dfrac{3}{2}-\\sqrt{3}\\right)$\n$=3+\\dfrac{3}{2}+\\sqrt{3}$\n$=\\dfrac{9}{2}+\\sqrt{3}$',
      les: 'Let op de mintekens: $-3\\cos\\pi=-3\\cdot(-1)=3$.' },
    { id: 'q5', onderwerp: 'Eerst samenvoegen', pt: 2,
      opgave: 'Voeg eerst samen tot één integraal en bereken dan: $\\displaystyle\\int_0^{\\ln 2}\\left(e^x+1\\right)\\mathrm{d}x-\\int_{\\ln 3}^{\\ln 2}\\left(e^x+1\\right)\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: 'Bovengrens van de samengevoegde integraal $\\displaystyle\\int_0^{\\ldots}\\left(e^x+1\\right)\\mathrm{d}x$:', ok: 'ln(3)', check: { waarde: 'ln(3)' }, hulp: 'Exact: ln met ln( ).' },
        { type: 'getal', label: 'De integraal is', ok: '2+ln(3)', check: { waarde: '2+ln(3)' }, hulp: 'Exact: ln met ln( ).' }
      ],
      tip: 'Draai de grenzen van de tweede integraal om: $-\\displaystyle\\int_{\\ln 3}^{\\ln 2}=+\\int_{\\ln 2}^{\\ln 3}$. Dan sluiten de intervallen aan. Gebruik $e^{\\ln 3}=3$.',
      uitwerking: '$\\displaystyle\\int_0^{\\ln 2}(e^x+1)\\,\\mathrm{d}x+\\int_{\\ln 2}^{\\ln 3}(e^x+1)\\,\\mathrm{d}x$\n$\\displaystyle=\\int_0^{\\ln 3}(e^x+1)\\,\\mathrm{d}x$\n$=\\Big[e^x+x\\Big]_0^{\\ln 3}$\n$=\\left(e^{\\ln 3}+\\ln 3\\right)-\\left(e^0+0\\right)$\n$=\\left(3+\\ln 3\\right)-1$\n$=2+\\ln 3$',
      les: '$e^{\\ln a}=a$ en $e^0=1$.' }
  ]
});
