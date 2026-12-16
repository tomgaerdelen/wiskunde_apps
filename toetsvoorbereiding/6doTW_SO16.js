REM_REGISTREER({
  klas: '6doTW', id: 'SO16', titel: 'SO 8 De normale verdeling',
  leerstof: 'Normaliteit nagaan, een kans met de tabel, kansen en grenswaarden met GeoGebra en een gemiddelde terugrekenen (GeoGebra en tabel).', sem: 2, minuten: 28, scheiding: ';',
  vragen: [
    { id: 'q1', onderwerp: 'Normaliteit nagaan', pt: 3, gg: 'rekenwerk',
      opgave: 'Van 24 gegoten onderdelen meet men de massa (in gram):\n45,9 · 48,0 · 48,4 · 48,9 · 49,2 · 49,5 · 49,8 · 50,0 · 50,2 · 50,4 · 50,6 · 50,8 · 51,0 · 51,2 · 51,4 · 51,6 · 51,9 · 52,2 · 52,5 · 52,8 · 53,2 · 53,7 · 54,4 · 54,9\nGa na of je mag besluiten dat de massa normaal verdeeld is.',
      velden: [
        { type: 'getal', label: '$\\bar{x}$ (2 decimalen):', ok: '50.94', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'getal', label: '$s$ (2 decimalen):', ok: '2.11', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'matrix', label: 'Percentage waarden binnen $\\bar{x}\\pm ks$ (1 decimaal):', kol: 3, ok: ['70.8', '95.8', '100'], tol: 0.111, kop: ['1s', '2s', '3s'], hulp: 'Typ percentages zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['bij benadering normaal verdeeld', 'niet normaal verdeeld'], ok: 'bij benadering normaal verdeeld' }
      ],
      tip: 'Voer de data in GeoGebra in een rekenblad of lijst in. Bereken gemiddelde en standaardafwijking $s$ en tel hoeveel waarden in $[\\bar x-ks;\\ \\bar x+ks]$ liggen. Vergelijk met 68 %, 95 % en 99,7 %.',
      uitwerking: '$\\bar x\\approx 50{,}94$ g en $s\\approx 2{,}11$ g\n1s: $[48{,}83;\\ 53{,}05]$: 17 van 24 $=70{,}8\\,\\%\\ge 68\\,\\%$ ok\n2s: $[46{,}72;\\ 55{,}16]$: 23 van 24 $=95{,}8\\,\\%\\ge 95\\,\\%$ ok\n3s: alle waarden $=100\\,\\%\\ge 99{,}7\\,\\%$ ok\nBesluit: $X\\sim N(50{,}94;\\,2{,}11)$ is een goed model.' },
    { id: 'q2', onderwerp: 'Kans met de tabel', pt: 2,
      opgave: '$X\\sim N(80;\\,6)$. Bereken met de tabel (geen GeoGebra) de kans $P(74<X<89)$ in %.',
      velden: [
        { type: 'matrix', label: 'De $z$-waarden:', kol: 2, ok: ['-1', '1.5'], kop: ['x=74', 'x=89'] },
        { type: 'getal', label: 'Kans in %:', ok: '77.45', tol: 0.0211, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: '$z=\\dfrac{x-\\mu}{\\sigma}$ en $P(Z<-z)=1-P(Z<z)$.',
      uitwerking: '$z_1=\\dfrac{74-80}{6}=-1$, $z_2=\\dfrac{89-80}{6}=1{,}5$\n$P(-1<Z<1{,}5)=P(Z<1{,}5)-\\left(1-P(Z<1)\\right)$\n$=0{,}9332-(1-0{,}8413)=0{,}7745$, dus $77{,}45\\,\\%$' },
    { id: 'q3', onderwerp: 'Kansen en grenswaarden met GeoGebra', pt: 3, gg: 'rekenwerk',
      opgave: 'De levensduur $X$ van een type pomp is normaal verdeeld: $X\\sim N(5200;\\,340)$ (in uren).',
      velden: [
        { type: 'getal', label: 'Kans in % dat een pomp minder dan 4600 uren meegaat:', ok: '3.88', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: 'De 10 % langst werkende pompen halen minstens (uren):', ok: '5635.73', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'matrix', label: 'Het symmetrisch interval met 95 % van de pompen (uren):', kol: 2, ok: ['4533.61', '5866.39'], tol: 0.0111, kop: ['ondergrens', 'bovengrens'], hulp: 'Typ telkens een getal met 2 decimalen.' }
      ],
      tip: 'Schrijf eerst de kans in symbolen. „Langst werkende” hoort bij de rechterstaart. Voor 95 % in het midden: in elke staart 2,5 %.',
      uitwerking: '$P(X<4600)\\approx 3{,}88\\,\\%$\n$P(X>a)=0{,}10\\iff P(X<a)=0{,}90\\iff a\\approx 5635{,}73$ uren\n$P(X<a_1)=0{,}025$ en $P(X>b_1)=0{,}025$\n$[4533{,}61;\\ 5866{,}39]$' },
    { id: 'q4', onderwerp: 'Gemiddelde terugrekenen', pt: 2, gg: 'rekenwerk',
      opgave: 'Een machine vult verfbussen. De inhoud is normaal verdeeld met $\\sigma=5$ ml. Hoogstens 3 % van de bussen mag minder dan 750 ml bevatten. Op welk gemiddelde moet men de machine minstens instellen? (2 decimalen)',
      velden: [
        { type: 'getal', label: '$\\mu\\approx$', ok: '759.40', tol: 0.0111, check: { waarde: '750+1.880793608*5' }, hulp: 'Typ een getal met 2 decimalen (ml).' }
      ],
      tip: 'Stel $P(X<750)=0{,}03$. Zoek de bijhorende $z$-waarde en los $\\dfrac{750-\\mu}{5}=z$ op.',
      uitwerking: '$P(X<750)=0{,}03\\iff z\\approx -1{,}8808$\n$\\dfrac{750-\\mu}{5}=-1{,}8808\\iff\\mu\\approx 759{,}40$ ml' }
  ]
});
