REM_REGISTREER({
  klas: '5doSW', id: 'SO12', titel: 'SO 12 Toepassingen op matrices',
  leerstof: 'Matrixproducten in een context, wegenmatrices, Lesliematrices en overgangsmatrices (met GeoGebra).', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Matrixproduct in een context', pt: 3, gg: 'rekenwerk', opgave: 'De prijzen (in euro) in drie zwembaden voor een volwassene, een jongere en een kind staan in $T=\\begin{bmatrix}6&4&3\\\\7&3&2\\\\5&5&2\\end{bmatrix}$ (rijen: zwembad 1, 2, 3). De samenstelling van twee gezinnen staat in $G=\\begin{bmatrix}2&1\\\\1&3\\\\2&0\\end{bmatrix}$ (kolommen: gezin $P$, gezin $R$). Bereken $H=T\\cdot G$ met GeoGebra.',
      velden: [
        { type: 'matrix', label: '$H=$', kol: 2, ok: ['22', '18', '21', '16', '19', '20'], kop: ['P', 'R'], zij: ['1', '2', '3'] },
        { type: 'mc', ok: 1, opties: ['het aantal personen per gezin', 'de totale prijs per zwembad voor elk gezin', 'de prijs per persoon in elk zwembad', 'de totale prijs voor de twee gezinnen samen'], label: 'Wat betekent $H$?', waarom: ['Dat staat in $G$.', '', 'Dat staat in $T$.', 'Er is een kolom per gezin: de gezinnen zijn nog niet samengeteld.'] }
      ],
      tip: 'Typ een matrix in GeoGebra rij per rij tussen accolades, bv. {{1,2},{3,4}}.',
      uitwerking: '$H=T\\cdot G=\\begin{bmatrix}22&18\\\\21&16\\\\19&20\\end{bmatrix}$ ($3\\times 2$: zwembad $\\times$ gezin)\n$\\to$ de totale prijs die elk gezin in elk zwembad betaalt' },
    { id: 'q4', onderwerp: 'Wegenmatrix', pt: 1, opgave: 'De figuur toont de straten met eenrichtingsverkeer tussen drie pleinen $A$, $B$ en $C$. Vul de directe-wegenmatrix $M$ in (kolom = van, rij = naar).',
      fig: { svg: '<svg viewBox="0 0 340 240" width="340" height="240" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13"><path d="M87 54 Q170 24 247.4 52.0" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="243.2,54.7 253,54 245.9,47.2" fill="#1e3a8a"/><path d="M253 66 Q170 96 92.6 68.0" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="96.8,65.3 87,66 94.1,72.8" fill="#1e3a8a"/><path d="M78 76 Q116.5 134.0 151.7 187.0" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="146.7,186.7 155,192 153.4,182.3" fill="#1e3a8a"/><path d="M252 70 Q200 110 181.5 179.2" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="178.5,175.3 180,185 186.2,177.3" fill="#1e3a8a"/><path d="M258 74 Q222 136 187.5 185.1" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="185.9,180.3 184,190 192.5,184.9" fill="#1e3a8a"/><path d="M187 197 Q262 160 275.0 82.9" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><polygon points="278.4,86.5 276,77 270.6,85.2" fill="#1e3a8a"/><circle cx="70" cy="60" r="17" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.8"/><text x="70" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">A</text><circle cx="270" cy="60" r="17" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.8"/><text x="270" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">B</text><circle cx="170" cy="200" r="17" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.8"/><text x="170" y="205" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">C</text></svg>' },
      velden: [
        { type: 'matrix', label: '$M=$', kol: 3, ok: ['0', '1', '0', '1', '0', '1', '1', '2', '0'], kop: ['A', 'B', 'C'], zij: ['A', 'B', 'C'], hoek: '\\text{van}\\rightarrow' }
      ],
      tip: 'Werk kolom per kolom: hoeveel straten vertrekken er vanuit $A$, en naar waar?',
      uitwerking: 'Van $A$: 1 straat naar $B$ en 1 naar $C$. Van $B$: 1 naar $A$ en 2 naar $C$. Van $C$: 1 naar $B$.\n$M=\\begin{bmatrix}0&1&0\\\\1&0&1\\\\1&2&0\\end{bmatrix}$' },
    { id: 'q5', onderwerp: 'Wegen in meer stappen', pt: 3, gg: 'rekenwerk', opgave: 'Voor drie andere pleinen $K$, $L$ en $M$ is de wegenmatrix $N=\\begin{bmatrix}0&2&1\\\\1&0&0\\\\0&1&0\\end{bmatrix}$ (kolommen: van $K$, $L$, $M$; rijen: naar $K$, $L$, $M$).',
      velden: [
        { type: 'matrix', label: '$N^2=$', kol: 3, ok: ['2', '1', '0', '0', '2', '1', '1', '0', '0'] },
        { type: 'getal', label: 'Op hoeveel manieren kan je van $K$ naar $K$ in precies 2 stappen?', ok: '2', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: 'Op hoeveel manieren kan je van $L$ naar $K$ in **hoogstens** 3 stappen?', ok: '7', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Hoogstens 3 stappen: 1 stap **of** 2 stappen **of** 3 stappen. Tel dus drie matrices op.',
      uitwerking: '$N^2=\\begin{bmatrix}2&1&0\\\\0&2&1\\\\1&0&0\\end{bmatrix}$\nVan $K$ (kolom 1) naar $K$ (rij 1): 2 manieren\n$N+N^2+N^3=\\begin{bmatrix}3&7&3\\\\3&3&1\\\\1&3&1\\end{bmatrix}$\nVan $L$ (kolom 2) naar $K$ (rij 1): 7 manieren',
      les: 'Enkel $N^3$ geeft de wegen in precies 3 stappen.' },
    { id: 'q7', onderwerp: 'Lesliematrix', pt: 1, opgave: 'Bij een diersoort wordt 40 % van de pasgeborenen 1 jaar en 50 % van de eenjarigen 2 jaar. Geen enkel dier wordt 3 jaar. Eenjarigen krijgen gemiddeld 2 jongen per jaar, tweejarigen 3. Vul de Lesliematrix in met leeftijdsklassen $[0\\,;\\,1\\mathclose{[}$, $[1\\,;\\,2\\mathclose{[}$ en $[2\\,;\\,3\\mathclose{[}$.',
      velden: [
        { type: 'matrix', label: '$L=$', kol: 3, ok: ['0', '2', '3', '0.4', '0', '0', '0', '0.5', '0'] }
      ],
      tip: 'Eerste rij: aantal jongen per leeftijdsklasse. Onder de diagonaal: de kans om de volgende klasse te halen.',
      uitwerking: 'Vruchtbaarheid in de eerste rij, overlevingskansen onder de diagonaal:\n$L=\\begin{bmatrix}0&2&3\\\\0{,}4&0&0\\\\0&0{,}5&0\\end{bmatrix}$' },
    { id: 'q8', onderwerp: 'Rekenen met een Lesliematrix', pt: 2, gg: 'rekenwerk', opgave: 'Een andere diersoort heeft Lesliematrix $L=\\begin{bmatrix}0&1&2\\\\0{,}4&0&0\\\\0&0{,}5&0\\end{bmatrix}$ en startpopulatie $P_0=\\begin{bmatrix}200\\\\100\\\\50\\end{bmatrix}$.',
      velden: [
        { type: 'matrix', label: '$P_1=L\\cdot P_0=$', kol: 1, ok: ['200', '80', '50'] },
        { type: 'matrix', label: '$P_3=L^3\\cdot P_0=$', kol: 1, ok: ['160', '72', '40'] },
        { type: 'kies', label: 'Op lange termijn zal deze populatie', opties: ['uitsterven', 'blijven groeien', 'constant blijven'], ok: 'uitsterven' }
      ],
      tip: 'Voor de lange termijn: bereken een hoge macht, bijvoorbeeld $L^{100}\\cdot P_0$.',
      uitwerking: '$P_1=L\\cdot P_0=\\begin{bmatrix}200\\\\80\\\\50\\end{bmatrix}$\n$P_3=L^3\\cdot P_0=\\begin{bmatrix}160\\\\72\\\\40\\end{bmatrix}$\nVoor een hoge macht (bv. $L^{100}\\cdot P_0$) naderen alle aantallen 0: de populatie zal uitsterven.' },
    { id: 'q9', onderwerp: 'Overgangsmatrix', pt: 2, opgave: 'In een stad zijn er twee fitnesscentra, $A$ en $B$. Elk jaar blijft 90 % van de leden van $A$ en gaat 10 % naar $B$. Van de leden van $B$ blijft 80 % en gaat 20 % naar $A$. Nu heeft $A$ 400 leden en $B$ 500 leden.',
      velden: [
        { type: 'matrix', label: 'Overgangsmatrix (kolom = van, rij = naar):', kol: 2, ok: ['0.9', '0.2', '0.1', '0.8'], kop: ['A', 'B'], zij: ['A', 'B'] },
        { type: 'matrix', label: 'Aantal leden na 1 jaar:', kol: 1, ok: ['460', '440'], zij: ['A', 'B'] }
      ],
      tip: 'Controle: in elke kolom moet de som 1 zijn.',
      uitwerking: '$M=\\begin{bmatrix}0{,}9&0{,}2\\\\0{,}1&0{,}8\\end{bmatrix}$ (elke kolom heeft som 1)\n$P_1=M\\cdot P_0=\\begin{bmatrix}0{,}9&0{,}2\\\\0{,}1&0{,}8\\end{bmatrix}\\cdot\\begin{bmatrix}400\\\\500\\end{bmatrix}=\\begin{bmatrix}460\\\\440\\end{bmatrix}$' }
  ]
});
