REM_REGISTREER({
  klas: '5doSW', id: 'SO13', titel: 'SO 13 Stelsels',
  leerstof: 'Stelsels oplossen met matrices (echelonvorm), stelsels met GeoGebra (geen of oneindig veel oplossingen), inzichtsvragen en een vraagstuk.', sem: 2,
  vragen: [
    { id: 'q3', onderwerp: 'Volledig stelsel zonder GeoGebra', pt: 4, opgave: 'Los op met matrices: $\\begin{cases}3x+4y-z=12\\\\x+2y+z=4\\\\2x+y+3z=1\\end{cases}$',
      velden: [
        { type: 'matrix', label: '', kol: 3, ok: ['1', '2', '-1'], kop: ['x', 'y', 'z'] }
      ],
      tip: 'Zet eerst de rij die met 1 begint bovenaan.',
      uitwerking: '$\\left[\\begin{array}{ccc|c}3&4&-1&12\\\\1&2&1&4\\\\2&1&3&1\\end{array}\\right]\\sim\\left[\\begin{array}{ccc|c}1&2&1&4\\\\3&4&-1&12\\\\2&1&3&1\\end{array}\\right]$ ($R_{12}$)\n$\\sim\\left[\\begin{array}{ccc|c}1&2&1&4\\\\0&-2&-4&0\\\\0&-3&1&-7\\end{array}\\right]$ ($R_2-3R_1$, $R_3-2R_1$)\n$\\sim\\left[\\begin{array}{ccc|c}1&2&1&4\\\\0&1&2&0\\\\0&-3&1&-7\\end{array}\\right]$ ($R_2/(-2)$) $\\;\\sim\\left[\\begin{array}{ccc|c}1&2&1&4\\\\0&1&2&0\\\\0&0&7&-7\\end{array}\\right]$ ($R_3+3R_2$)\n$z=-1$, $y=-2\\cdot(-1)=2$, $x=4-2\\cdot 2+1=1$\n$V=\\{(1,2,-1)\\}$',
      les: 'Controleer je oplossing door ze in de drie vergelijkingen in te vullen.' },
    { id: 'q4', onderwerp: 'Stelsel met GeoGebra (1)', pt: 2, gg: 'rekenwerk', opgave: 'Los op met GeoGebra (RREF): $\\begin{cases}x+y+z=2\\\\2x-y+z=1\\\\3x+2z=5\\end{cases}$',
      velden: [
        { type: 'matrix', label: 'Laatste rij van de RREF-matrix:', kol: 4, ok: ['0', '0', '0', '1'], kop: ['x', 'y', 'z', '\\text{r.l.}'] },
        { type: 'kies', label: 'Het stelsel heeft', opties: ['juist één oplossing', 'geen oplossingen', 'oneindig veel oplossingen'], ok: 'geen oplossingen' }
      ],
      tip: 'Vertaal de laatste rij terug naar een vergelijking.',
      uitwerking: '$\\left[\\begin{array}{ccc|c}1&1&1&2\\\\2&-1&1&1\\\\3&0&2&5\\end{array}\\right]\\;\\sim\\;$ RREF $\\;\\left[\\begin{array}{ccc|c}1&0&\\frac{2}{3}&0\\\\[5pt]0&1&\\frac{1}{3}&0\\\\[5pt]0&0&0&1\\end{array}\\right]$\nLaatste rij: $0=1$. Strijdig stelsel, geen oplossingen: $V=\\varnothing$.' },
    { id: 'q5', onderwerp: 'Stelsel met GeoGebra (2)', pt: 2, gg: 'rekenwerk', opgave: 'Los op met GeoGebra (RREF): $\\begin{cases}x-y+z=2\\\\2x+y+5z=7\\\\3x+6z=9\\end{cases}$. Stel $z=t\\in\\text{IR}$.',
      velden: [
        { type: 'expr', label: '$x=$', ok: '3-2t', var: 't', hulp: 'Typ een uitdrukking in t.' },
        { type: 'expr', label: '$y=$', ok: '1-t', var: 't', hulp: 'Typ een uitdrukking in t.' }
      ],
      tip: 'Schrijf de RREF-matrix terug als stelsel en zonder $x$ en $y$ af.',
      uitwerking: 'RREF: $\\left[\\begin{array}{ccc|c}1&0&2&3\\\\0&1&1&1\\\\0&0&0&0\\end{array}\\right]$, dus $x+2z=3$ en $y+z=1$ ($0=0$)\nStel $z=t\\in\\text{IR}$: $x=3-2t$, $y=1-t$\n$V=\\{(3-2t,\\,1-t,\\,t)\\mid t\\in\\text{IR}\\}$' },
    { id: 'q8', onderwerp: 'Oplossingsverzameling herkennen', pt: 1, opgave: 'De RREF-matrix van een stelsel geeft $x+2z=5$ en $y-z=1$. Welke verzameling ($t\\in\\text{IR}$) is **geen** juiste voorstelling van alle oplossingen?',
      velden: [
        { type: 'mc', ok: 2, opties: ['$\\{(5-2t,\\,1+t,\\,t)\\}$', '$\\{(7-2t,\\,t,\\,t-1)\\}$', '$\\{(5+2t,\\,1+t,\\,t)\\}$', '$\\{(5+2t,\\,1-t,\\,-t)\\}$'], waarom: ['Stel $z=t$: $x=5-2t$ en $y=1+t$. Deze is dus juist.', 'Stel $y=t$: $z=t-1$ en $x=5-2(t-1)=7-2t$. Deze is dus juist.', '', 'Stel $z=-t$: $x=5+2t$ en $y=1-t$. Deze is dus juist.'] }
      ],
      tip: 'Vul elke voorstelling in de twee vergelijkingen in.',
      uitwerking: 'Controleer door in te vullen in $x+2z=5$ en $y-z=1$.\nVoor $(5+2t,\\,1+t,\\,t)$: $x+2z=5+2t+2t=5+4t\\neq 5$, dus deze is fout.' },
    { id: 'q9', onderwerp: 'Aantal oplossingen', pt: 1, opgave: 'Een stelsel heeft 3 vergelijkingen en 4 onbekenden. Hoeveel oplossingen kan het hebben?',
      velden: [
        { type: 'mc', ok: 1, opties: ['juist één oplossing', 'nooit juist één oplossing: geen of oneindig veel', 'altijd oneindig veel oplossingen', 'nooit een oplossing'], waarom: ['Er zijn te weinig vergelijkingen om alle 4 onbekenden vast te leggen.', '', 'Het kan ook strijdig zijn.', 'Meestal zijn er net oneindig veel oplossingen.'] }
      ],
      uitwerking: 'Er zijn meer onbekenden dan vergelijkingen. Na RREF is er minstens één vrije onbekende (oneindig veel oplossingen), tenzij het stelsel strijdig is (geen oplossingen). Juist één oplossing kan nooit.' },
    { id: 'q10', onderwerp: 'Vraagstuk met meerdere oplossingen', pt: 3, gg: 'rekenwerk', opgave: 'Een groep van 10 mensen gaat naar het zwembad en betaalt samen 56 euro. Een volwassene betaalt 8 euro, een jongere 5 euro en een kind 2 euro. Van elke soort is er minstens 1. Noem $x$ = # volwassenen, $y$ = # jongeren, $z$ = # kinderen en stel $z=t$.',
      velden: [
        { type: 'expr', label: '$x=$', ok: 't+2', var: 't', hulp: 'Typ een uitdrukking in t.' },
        { type: 'expr', label: '$y=$', ok: '8-2t', var: 't', hulp: 'Typ een uitdrukking in t.' },
        { type: 'getal', label: 'Hoeveel mogelijke samenstellingen van de groep zijn er?', ok: '3', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Van elke soort minstens 1: zoek welke gehele waarden van $t$ mogen. Vergeet de voorwaarde voor $y$ niet.',
      uitwerking: '$\\begin{cases}x+y+z=10\\\\8x+5y+2z=56\\end{cases}$, RREF: $\\left[\\begin{array}{ccc|c}1&0&-1&2\\\\0&1&2&8\\end{array}\\right]$\nStel $z=t$: $x=2+t$, $y=8-2t$\n$z\\geq 1\\iff t\\geq 1$ en $y\\geq 1\\iff 2t\\leq 7\\iff t\\leq 3$ ($t$ geheel)\n$t=1$: $(3,6,1)$ of $t=2$: $(4,4,2)$ of $t=3$: $(5,2,3)$\nOpl: er zijn 3 mogelijkheden.' }
  ]
});
