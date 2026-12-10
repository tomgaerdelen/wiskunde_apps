REM_REGISTREER({
  klas: '6doTW', id: 'SO19', titel: 'SO 11 Reeksen en convergentie',
  leerstof: 'Meetkundige reeks in een context, convergentiecriteria (Cauchy en d\'Alembert), Maclaurinreeks en convergentiestraal.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'Meetkundige reeks in een context', pt: 2, opgave: 'Een gewicht aan een veer zakt eerst 20 cm. Daarna gaat het telkens omhoog en weer omlaag, elke keer 80 % van de vorige afstand (dus 16 cm omhoog, 16 cm omlaag, 12,8 cm omhoog, 12,8 cm omlaag, …). Welke totale afstand legt het gewicht af?',
      velden: [
        { type: 'getal', label: 'Totale afstand (in cm):', ok: '180', hulp: 'Typ een getal.', check: { waarde: '20+2*16/0.2' } }
      ],
      tip: 'Vanaf de tweede beweging komt elke afstand twee keer voor: omhoog **en** omlaag.',
      uitwerking: '$20+2\\cdot\\left(16+16\\cdot 0{,}8+16\\cdot(0{,}8)^2+\\ldots\\right)$ met M.R. $u_1=16$ en $q=0{,}8$\n$=20+2\\cdot\\dfrac{u_1}{1-q}=20+2\\cdot\\dfrac{16}{1-0{,}8}=20+160=180$ cm',
      les: 'De eerste 20 cm komt maar één keer voor.' },
    { id: 'q5', onderwerp: 'Criterium van Cauchy', pt: 2, opgave: 'Onderzoek met Cauchy: $\\displaystyle\\sum_{n=1}^{+\\infty}\\left(\\dfrac{3n-1}{5n+2}\\right)^n$',
      velden: [
        { type: 'getal', label: '$L=\\displaystyle\\lim_{n\\to+\\infty}\\sqrt[n]{|u_n|}=$', ok: '3/5', hulp: 'Typ een breuk.' },
        { type: 'kies', label: 'Besluit:', opties: ['convergent', 'divergent', 'geen besluit'], ok: 'convergent' }
      ],
      tip: 'De $n$-de wortel en de macht $n$ heffen elkaar op.',
      uitwerking: '$L=\\displaystyle\\lim_{n\\to+\\infty}\\left|\\dfrac{3n-1}{5n+2}\\right|=\\dfrac{3}{5}<1$: convergent' },
    { id: 'q11', onderwerp: 'Criterium van d\'Alembert', pt: 2, opgave: 'Onderzoek met d\'Alembert: $\\displaystyle\\sum_{n=1}^{+\\infty}\\dfrac{n^2}{7^n}$',
      velden: [
        { type: 'getal', label: '$L=\\displaystyle\\lim_{n\\to+\\infty}\\left|\\dfrac{u_{n+1}}{u_n}\\right|=$', ok: '1/7' },
        { type: 'kies', label: 'Besluit:', opties: ['convergent', 'divergent', 'geen besluit'], ok: 'convergent' }
      ],
      tip: 'Schrijf de dubbele breuk als een product en vereenvoudig de machten.',
      uitwerking: '$\\dfrac{u_{n+1}}{u_n}=\\dfrac{(n+1)^2}{7^{n+1}}\\cdot\\dfrac{7^n}{n^2}=\\dfrac{(n+1)^2}{7n^2}$\n$L=\\displaystyle\\lim_{n\\to+\\infty}\\dfrac{(n+1)^2}{7n^2}=\\dfrac{1}{7}<1$: convergent' },
    { id: 'q12', onderwerp: 'Maclaurinreeks en convergentiestraal', pt: 3, opgave: 'Bepaal de eerste vier coëfficiënten van de Maclaurinreeks van $f(x)=e^{-3x}$ en de convergentiestraal.',
      velden: [
        { type: 'matrix', label: '', kol: 4, ok: ['1', '-3', '9/2', '-9/2'], kop: ['1', 'x', 'x^2', 'x^3'], hulp: 'Typ in elk vakje de coëfficiënt (breuken met /).', pt: 2 },
        { type: 'kies', label: 'Convergentiestraal:', opties: ['r = 1', 'r = 3', 'r = 1/3', 'r = +∞'], ok: 'r = +∞' }
      ],
      tip: 'Coëfficiënt van $x^k$: $\\dfrac{f^{(k)}(0)}{k!}$',
      uitwerking: '$f^{(k)}(x)=(-3)^ke^{-3x}$, dus $f^{(k)}(0)=(-3)^k$\n$e^{-3x}=1-3x+\\dfrac{9x^2}{2!}-\\dfrac{27x^3}{3!}+\\ldots=1-3x+\\dfrac{9}{2}x^2-\\dfrac{9}{2}x^3+\\ldots$\nd\'Alembert: $\\displaystyle\\lim_{n\\to+\\infty}\\left|\\dfrac{-3x}{n+1}\\right|=0<1$ voor alle $x$: $r=+\\infty$' }
  ]
});
