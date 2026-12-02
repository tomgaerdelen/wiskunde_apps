REM_REGISTREER({
  klas: '6doTW', id: 'SO14', titel: 'SO 14 Inhoud, booglengte en manteloppervlakte',
  leerstof: 'Inhoud van omwentelingslichamen, booglengte en manteloppervlakte.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q11', onderwerp: 'Inhoud om twee assen', pt: 3, opgave: 'De kromme $y=x+2$ met $x\\in[0\\,;\\,3]$ wentelt om een as. Bereken telkens de inhoud van het lichaam (exact).',
      velden: [
        { type: 'getal', label: 'Om de $x$-as: $V=$', ok: '39pi', check: { integraal: { f: 'pi*(x+2)^2', a: 0, b: 3 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' },
        { type: 'getal', label: 'Om de $y$-as: $V=$', ok: '9pi', check: { integraal: { f: 'pi*(x-2)^2', a: 2, b: 5 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' }
      ],
      tip: 'Om de $y$-as: schrijf $x$ in functie van $y$ en pas de grenzen aan.',
      uitwerking: 'Om de $x$-as: $V=\\pi\\displaystyle\\int_0^3(x+2)^2\\,\\mathrm{d}x=\\pi\\left[\\dfrac{(x+2)^3}{3}\\right]_0^3=\\pi\\left(\\dfrac{125}{3}-\\dfrac{8}{3}\\right)=39\\pi$\nOm de $y$-as: $x=y-2$, $x=0$ wordt $y=2$ en $x=3$ wordt $y=5$\n$V=\\pi\\displaystyle\\int_2^5(y-2)^2\\,\\mathrm{d}y=\\pi\\left[\\dfrac{(y-2)^3}{3}\\right]_2^5=9\\pi$' },
    { id: 'q5', onderwerp: 'Inhoud met GeoGebra', pt: 2, gg: 'rekenwerk', opgave: 'Een plastic dop ontstaat door de kromme $y=0{,}5x^2+1$ met $x\\in[0\\,;\\,3]$ (in cm) om de $x$-as te wentelen. Bereken volledig met GeoGebra.',
      velden: [
        { type: 'getal', label: 'Inhoud van één dop (in cm³), op 2 decimalen:', ok: '75.87', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'getal', label: 'Hoeveel volledige doppen kan men maken met 2 liter kunststof als 80 % ervan bruikbaar is?', ok: '21', hulp: 'Typ een geheel getal.' }
      ],
      tip: '1 liter = 1 dm³ = 1000 cm³.',
      uitwerking: '$V=\\pi\\displaystyle\\int_0^3\\left(0{,}5x^2+1\\right)^2\\,\\mathrm{d}x\\approx 75{,}87$ cm³\n2 liter $=2000$ cm³, bruikbaar: $0{,}80\\cdot 2000=1600$ cm³\n$\\dfrac{1600}{75{,}87}\\approx 21{,}09$: 21 doppen' },
    { id: 'q12', onderwerp: 'Booglengte van een parameterkromme', pt: 3, opgave: 'Bereken de lengte van de kromme $\\begin{cases}x=3t^2\\\\y=t^3\\end{cases}$ met $t\\in[0\\,;\\,\\sqrt{5}]$.',
      velden: [
        { type: 'getal', label: '$l=$', ok: '19', check: { integraal: { f: '3x*sqrt(4+x^2)', a: 0, b: 'sqrt(5)' } }, hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Breng $3t$ buiten de wortel ($t\\geq 0$) en gebruik een substitutie.',
      uitwerking: '$x\'(t)=6t$ en $y\'(t)=3t^2$\n$l=\\displaystyle\\int_0^{\\sqrt{5}}\\sqrt{36t^2+9t^4}\\,\\mathrm{d}t=\\int_0^{\\sqrt{5}}3t\\sqrt{4+t^2}\\,\\mathrm{d}t$\n$=\\left[(4+t^2)^{\\frac{3}{2}}\\right]_0^{\\sqrt{5}}=27-8=19$' },
    { id: 'q13', onderwerp: 'Manteloppervlakte', pt: 3, opgave: 'De kromme $y=\\sqrt{6x}$ met $x\\in[0\\,;\\,12]$ wentelt om de $x$-as. Bereken de manteloppervlakte (exact).',
      velden: [
        { type: 'getal', label: '$A=$', ok: '156pi', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.', check: { integraal: { f: 'sqrt(6x+9)', a: 0, b: 12, maal: '2pi' } } }
      ],
      tip: 'Breng alles onder één wortelteken.',
      uitwerking: '$y\'=\\dfrac{3}{\\sqrt{6x}}$, $1+(y\')^2=1+\\dfrac{9}{6x}$\n$A=2\\pi\\displaystyle\\int_0^{12}\\sqrt{6x}\\cdot\\sqrt{1+\\dfrac{9}{6x}}\\,\\mathrm{d}x=2\\pi\\int_0^{12}\\sqrt{6x+9}\\,\\mathrm{d}x$\n$=2\\pi\\left[\\dfrac{(6x+9)^{\\frac{3}{2}}}{9}\\right]_0^{12}=\\dfrac{2\\pi}{9}(729-27)=156\\pi$' }
  ]
});
