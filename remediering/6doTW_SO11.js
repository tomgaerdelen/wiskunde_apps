REM_REGISTREER({
  klas: '6doTW', id: 'SO11', titel: 'SO 11 Splitsen en substitutie',
  leerstof: 'Standaardintegralen, splitsen, substitutie en grenzen aanpassen.', sem: 2,
  vragen: [
    { id: 'q11', onderwerp: 'Standaardintegralen', pt: 2, opgave: 'Bereken.',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{1}{36+x^2}\\,\\mathrm{d}x=$', ok: 'bgtan(x/6)/6', plusC: true, dom: [-3, 3], check: { primVan: '1/(36+x^2)' }, toon: '$\\dfrac{1}{6}\\,\\text{Bgtan}\\,\\dfrac{x}{6}+c$' },
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{1}{\\sqrt{49-x^2}}\\,\\mathrm{d}x=$', ok: 'bgsin(x/7)', plusC: true, dom: [-3, 3], check: { primVan: '1/sqrt(49-x^2)' }, toon: '$\\text{Bgsin}\\,\\dfrac{x}{7}+c$' }
      ],
      uitwerking: '$\\displaystyle\\int\\dfrac{1}{a^2+x^2}\\,\\mathrm{d}x=\\dfrac{1}{a}\\,\\text{Bgtan}\\,\\dfrac{x}{a}+c$ met $a=6$: $\\dfrac{1}{6}\\,\\text{Bgtan}\\,\\dfrac{x}{6}+c,\\;c\\in\\text{IR}$\n$\\displaystyle\\int\\dfrac{1}{\\sqrt{a^2-x^2}}\\,\\mathrm{d}x=\\text{Bgsin}\\,\\dfrac{x}{a}+c$ met $a=7$: $\\text{Bgsin}\\,\\dfrac{x}{7}+c,\\;c\\in\\text{IR}$' },
    { id: 'q12', onderwerp: 'Splitsen', pt: 2, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{x^2+13}{x^2+9}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'x+4/3*bgtan(x/3)', plusC: true, dom: [-3, 3], check: { primVan: '(x^2+13)/(x^2+9)' }, toon: '$x+\\dfrac{4}{3}\\,\\text{Bgtan}\\,\\dfrac{x}{3}+c$' }
      ],
      tip: 'Schrijf de teller als de noemer plus een getal.',
      uitwerking: '$\\dfrac{x^2+13}{x^2+9}=\\dfrac{x^2+9+4}{x^2+9}=1+\\dfrac{4}{x^2+9}$\n$I=x+\\dfrac{4}{3}\\,\\text{Bgtan}\\,\\dfrac{x}{3}+c,\\;c\\in\\text{IR}$' },
    { id: 'q13', onderwerp: 'Substitutie (1)', pt: 2, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{3x^2+\\cos x}{x^3+\\sin x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'ln(abs(x^3+sin(x)))', plusC: true, dom: [0.4, 3], check: { primVan: '(3x^2+cos(x))/(x^3+sin(x))' }, toon: '$\\ln|x^3+\\sin x|+c$' }
      ],
      uitwerking: 'Stel $u=x^3+\\sin x$, $\\mathrm{d}u=(3x^2+\\cos x)\\,\\mathrm{d}x$\n$I=\\displaystyle\\int\\dfrac{\\mathrm{d}u}{u}=\\ln|u|+c=\\ln|x^3+\\sin x|+c,\\;c\\in\\text{IR}$' },
    { id: 'q14', onderwerp: 'Substitutie (2)', pt: 2, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{e^x}{\\sqrt{16-e^{2x}}}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'bgsin(e^x/4)', plusC: true, dom: [-2, 1.2], check: { primVan: 'e^x/sqrt(16-e^(2x))' }, toon: '$\\text{Bgsin}\\,\\dfrac{e^x}{4}+c$' }
      ],
      tip: 'Schrijf $e^{2x}=(e^x)^2$.',
      uitwerking: 'Stel $u=e^x$, $\\mathrm{d}u=e^x\\,\\mathrm{d}x$\n$I=\\displaystyle\\int\\dfrac{\\mathrm{d}u}{\\sqrt{16-u^2}}=\\text{Bgsin}\\,\\dfrac{u}{4}+c=\\text{Bgsin}\\,\\dfrac{e^x}{4}+c,\\;c\\in\\text{IR}$' },
    { id: 'q15', onderwerp: 'Grenzen aanpassen', pt: 3, opgave: 'Bereken met substitutie en pas de grenzen aan: $\\displaystyle\\int_0^{\\frac{\\pi}{6}}\\dfrac{\\cos x}{1+2\\sin x}\\,\\mathrm{d}x$ (stel $u=1+2\\sin x$).',
      velden: [
        { type: 'matrix', label: 'Nieuwe grenzen:', kol: 2, ok: ['1', '2'], kop: ['x=0', 'x=\\frac{\\pi}{6}'], hulp: 'Typ de waarde van u.' },
        { type: 'getal', label: 'De integraal is', ok: 'ln(2)/2', check: { integraal: { f: 'cos(x)/(1+2sin(x))', a: 0, b: 'pi/6' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' }
      ],
      uitwerking: '$\\mathrm{d}u=2\\cos x\\,\\mathrm{d}x$; $x=0$ wordt $u=1$, $x=\\dfrac{\\pi}{6}$ wordt $u=2$\n$I=\\displaystyle\\dfrac{1}{2}\\int_1^2\\dfrac{\\mathrm{d}u}{u}=\\dfrac{1}{2}\\left[\\ln|u|\\right]_1^2=\\dfrac{1}{2}\\ln 2$' }
  ]
});
