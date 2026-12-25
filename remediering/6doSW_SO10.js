REM_REGISTREER({
  klas: '6doSW', id: 'SO10', titel: 'SO 4 Integratie door splitsing en substitutie',
  leerstof: 'Onbepaalde integralen door splitsing en substitutie, en bepaalde integralen met het aanpassen van de grenzen.', sem: 2,
  vragen: [
    { id: 'q2', onderwerp: 'Splitsen', pt: 2, opgave: 'Bereken.',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\left(3\\cos x+\\dfrac{1}{\\sin^2x}\\right)\\,\\mathrm{d}x=$', ok: '3sin(x)-cot(x)', plusC: true, dom: [0.3, 2.8], check: { primVan: '3cos(x)+1/sin(x)^2' } },
        { type: 'expr', label: '$\\displaystyle\\int\\left(\\dfrac{2}{x}-e^x\\right)\\,\\mathrm{d}x=$', ok: '2ln(abs(x))-e^x', plusC: true, dom: [-3, 3], check: { primVan: '2/x-e^x' }, toon: '$2\\ln|x|-e^x+c$' }
      ],
      uitwerking: '$\\displaystyle\\int\\left(3\\cos x+\\dfrac{1}{\\sin^2x}\\right)\\,\\mathrm{d}x=3\\int\\cos x\\,\\mathrm{d}x+\\int\\dfrac{1}{\\sin^2x}\\,\\mathrm{d}x$\n$=3\\sin x-\\cot x+c,\\;c\\in\\text{IR}$\n$\\displaystyle\\int\\left(\\dfrac{2}{x}-e^x\\right)\\,\\mathrm{d}x=2\\int\\dfrac{1}{x}\\,\\mathrm{d}x-\\int e^x\\,\\mathrm{d}x$\n$=2\\ln|x|-e^x+c,\\;c\\in\\text{IR}$',
      les: 'Vergeet de absolute waarde niet bij $\\ln|x|$ en het minteken bij $-\\cot x$.' },
    { id: 'q4', onderwerp: 'Substitutie met een macht', pt: 2, opgave: 'Bereken met een gepaste substitutie.',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int(2x+1)\\left(x^2+x\\right)^3\\,\\mathrm{d}x=$', ok: '(x^2+x)^4/4', plusC: true, dom: [-2, 2], check: { primVan: '(2x+1)(x^2+x)^3' } }
      ],
      tip: 'Neem voor $u$ de functie tussen de haakjes.',
      uitwerking: 'Stel $u=x^2+x$, $\\mathrm{d}u=(2x+1)\\,\\mathrm{d}x$: $\\displaystyle\\int u^3\\,\\mathrm{d}u=\\dfrac{u^4}{4}+c=\\dfrac{(x^2+x)^4}{4}+c,\\;c\\in\\text{IR}$' },
    { id: 'q11', onderwerp: 'Substitutie met een exp. functie', pt: 2, opgave: 'Bereken: $\\displaystyle\\int x^2\\,e^{x^3+2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'e^(x^3+2)/3', plusC: true, dom: [-1.3, 1.2], check: { primVan: 'x^2*e^(x^3+2)' }, toon: '$\\dfrac{e^{x^3+2}}{3}+c$' }
      ],
      tip: 'Neem voor $u$ de exponent.',
      uitwerking: 'Stel $u=x^3+2$, $\\mathrm{d}u=3x^2\\,\\mathrm{d}x$, dus $x^2\\,\\mathrm{d}x=\\dfrac{\\mathrm{d}u}{3}$\n$\\displaystyle\\dfrac{1}{3}\\int e^u\\,\\mathrm{d}u=\\dfrac{1}{3}e^u+c=\\dfrac{1}{3}e^{x^3+2}+c,\\;c\\in\\text{IR}$' },
    { id: 'q6', onderwerp: 'Substitutie met een goniometrische functie', pt: 2, opgave: 'Bereken met een gepaste substitutie.',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\cos x\\cdot e^{3\\sin x}\\,\\mathrm{d}x=$', ok: 'e^(3sin(x))/3', plusC: true, dom: [-3, 3], check: { primVan: 'cos(x)*e^(3sin(x))' } }
      ],
      uitwerking: 'Stel $u=3\\sin x$, $\\mathrm{d}u=3\\cos x\\,\\mathrm{d}x$: $\\displaystyle\\dfrac{1}{3}\\int e^u\\,\\mathrm{d}u=\\dfrac{1}{3}e^{3\\sin x}+c,\\;c\\in\\text{IR}$' },
    { id: 'q9', onderwerp: 'Grenzen aanpassen', pt: 3, opgave: 'Bereken met substitutie en pas de grenzen aan: $\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\dfrac{\\cos x}{(1+\\sin x)^2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'matrix', label: 'Nieuwe grenzen:', kol: 2, ok: ['1', '2'], kop: ['x=0\\text{ wordt }u=', 'x=\\tfrac{\\pi}{2}\\text{ wordt }u='] },
        { type: 'getal', label: 'De integraal is', ok: '1/2', check: { integraal: { f: 'cos(x)/(1+sin(x))^2', a: 0, b: 'pi/2' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' }
      ],
      tip: 'Neem voor $u$ de volledige uitdrukking tussen de haakjes.',
      uitwerking: 'Stel $u=1+\\sin x$, $\\mathrm{d}u=\\cos x\\,\\mathrm{d}x$; $x=0$ wordt $u=1$; $x=\\dfrac{\\pi}{2}$ wordt $u=2$\n$I=\\displaystyle\\int_1^2u^{-2}\\,\\mathrm{d}u=\\left[-\\dfrac{1}{u}\\right]_1^2=-\\dfrac{1}{2}+1=\\dfrac{1}{2}$' }
  ]
});
