REM_REGISTREER({
  klas: '5doSW', id: 'SO13', titel: 'SO 8 Stelsels',
  leerstof: 'Een stelsel met de hand tot echelonvorm, stelsels met GeoGebra (vrije onbekende, strijdig) en een vraagstuk met meerdere oplossingen.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Stelsel zonder GeoGebra', pt: 5, opgave: 'Los op zonder GeoGebra, met matrices tot de echelonvorm: $\\begin{cases}3x+y+2z=12\\\\x+2y-z=-1\\\\2x-3y+z=11\\end{cases}$. Noteer op papier elke rijoperatie.',
      velden: [ { type: 'matrix', label: 'De oplossing:', kol: 3, ok: ['3', '-1', '2'], kop: ['x', 'y', 'z'] } ],
      tip: 'Wissel eerst rij 1 en rij 2, dan staat er een 1 vooraan. Maak daarna nullen onder die 1.',
      uitwerking: '$\\left[\\begin{array}{ccc|c}1&2&-1&-1\\\\3&1&2&12\\\\2&-3&1&11\\end{array}\\right]$ (na $R_{12}$)\n$R_2-3R_1$ en $R_3-2R_1$: $\\left[\\begin{array}{ccc|c}1&2&-1&-1\\\\0&-5&5&15\\\\0&-7&3&13\\end{array}\\right]$\n$R_2/(-5)$ en daarna $R_3+7R_2$: $\\left[\\begin{array}{ccc|c}1&2&-1&-1\\\\0&1&-1&-3\\\\0&0&-4&-8\\end{array}\\right]$\n$R_3/(-4)$: $z=2$\n$y=-3+z=-1$\n$x=-1-2y+z=3$\n$V=\\{(3\\,,\\,-1\\,,\\,2)\\}$' },
    { id: 'q2', onderwerp: 'Stelsels met GeoGebra', pt: 4, gg: 'rekenwerk', opgave: 'Los op met GeoGebra (RREF).\nStelsel 1: $\\begin{cases}x+2y-z=3\\\\2x+y+z=3\\\\x-y+2z=0\\end{cases}$ (stel $z=t\\in\\text{IR}$)\nStelsel 2: $\\begin{cases}x+y+2z=4\\\\2x-y+z=2\\\\3x+3z=5\\end{cases}$',
      velden: [
        { type: 'expr', label: 'Stelsel 1: $x=$', ok: '1-t', var: 't', hulp: 'Typ een uitdrukking in t.' },
        { type: 'expr', label: 'Stelsel 1: $y=$', ok: '1+t', var: 't', hulp: 'Typ een uitdrukking in t.' },
        { type: 'kies', label: 'Stelsel 2 heeft', opties: ['juist één oplossing', 'geen oplossingen', 'oneindig veel oplossingen'], ok: 'geen oplossingen' }
      ],
      tip: 'Een rij met alleen nullen geeft een vrije onbekende. Een rij $0\\;0\\;0\\mid 1$ betekent strijdig.',
      uitwerking: 'Stelsel 1: RREF $=\\left[\\begin{array}{ccc|c}1&0&1&1\\\\0&1&-1&1\\\\0&0&0&0\\end{array}\\right]$, dus $x+z=1$ en $y-z=1$\n$V=\\{(1-t\\,,\\,1+t\\,,\\,t)\\mid t\\in\\text{IR}\\}$\nStelsel 2: de laatste rij van de RREF is $0\\;0\\;0\\mid 1$: strijdig, $V=\\varnothing$' },
    { id: 'q3', onderwerp: 'Vraagstuk met meerdere oplossingen', pt: 5, gg: 'rekenwerk', opgave: 'Een club voor ritmische gymnastiek koopt 16 stuks materiaal: hoepels van 5 euro, ballen van 8 euro en linten van 3 euro. De club betaalt 81 euro en koopt van elke soort minstens 1 stuk. Noem $x$ het aantal hoepels, $y$ het aantal ballen en $z$ het aantal linten.',
      velden: [
        { type: 'getal', label: 'Hoeveel mogelijke aankopen zijn er?', ok: '3', hulp: 'Typ een geheel getal.' },
        { type: 'matrix', label: 'De aankoop met de meeste ballen:', kol: 3, ok: ['4', '5', '7'], kop: ['x', 'y', 'z'] }
      ],
      tip: 'Je hebt 2 vergelijkingen en 3 onbekenden. Schrijf $x$ en $y$ in functie van $z$ en zoek de gehele, positieve oplossingen.',
      uitwerking: '$\\begin{cases}x+y+z=16\\\\5x+8y+3z=81\\end{cases}$\nRREF: $x+\\dfrac{5}{3}z=\\dfrac{47}{3}$ en $y-\\dfrac{2}{3}z=\\dfrac{1}{3}$\nStel $z=t$: $x=\\dfrac{47-5t}{3}$ en $y=\\dfrac{1+2t}{3}$\n$x$, $y$ en $z$ zijn gehele getallen vanaf 1: dat geeft $t=1,4,7$\n(14 hoepels, 1 bal, 1 lint) of (9, 3, 4) of (4, 5, 7): 3 mogelijkheden' }
  ]
});
