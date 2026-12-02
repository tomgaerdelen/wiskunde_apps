REM_REGISTREER({
  klas: '6doTW', id: 'SO16', titel: 'SO 16 De normale verdeling',
  leerstof: 'Normaliteit nagaan, kansen met de tabel en met GeoGebra, grenzen, symmetrisch interval en een nieuw gemiddelde.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Normaliteit nagaan', pt: 2, opgave: 'In een dataset van 50 metingen liggen er 35 in $[\\overline{x}-s\\,;\\,\\overline{x}+s]$, 48 in $[\\overline{x}-2s\\,;\\,\\overline{x}+2s]$ en 50 in $[\\overline{x}-3s\\,;\\,\\overline{x}+3s]$.',
      velden: [
        { type: 'matrix', label: 'Percentages:', kol: 3, ok: ['70', '96', '100'], kop: ['1s', '2s', '3s'], hulp: 'Typ percentages zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['bij benadering normaal verdeeld', 'niet normaal verdeeld'], ok: 'bij benadering normaal verdeeld' }
      ],
      tip: 'Vergelijk met 68 - 95 - 99,7.',
      uitwerking: '$\\dfrac{35}{50}=70\\,\\%\\geq 68\\,\\%$ ok\n$\\dfrac{48}{50}=96\\,\\%\\geq 95\\,\\%$ ok\n$\\dfrac{50}{50}=100\\,\\%\\geq 99{,}7\\,\\%$ ok\nBesluit: bij benadering normaal verdeeld.' },
    { id: 'q4', onderwerp: 'Kans met de tabel', pt: 2, opgave: '$X\\sim N(50;\\,5)$. Bereken $P(48<X<56)$ met de tabel: $P(Z<0{,}4)=0{,}6554$ en $P(Z<1{,}2)=0{,}8849$.',
      velden: [
        { type: 'matrix', label: 'De $z$-waarden:', kol: 2, ok: ['-0.4', '1.2'], kop: ['x=48', 'x=56'] },
        { type: 'getal', label: '$P(48<X<56)$ in %:', ok: '54.03', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: '$P(Z<-z)=1-P(Z<z)$',
      uitwerking: '$P(48<X<56)=P(-0{,}4<Z<1{,}2)=P(Z<1{,}2)-P(Z<-0{,}4)$\n$P(Z<-0{,}4)=1-P(Z<0{,}4)=1-0{,}6554=0{,}3446$\n$P(48<X<56)=0{,}8849-0{,}3446=0{,}5403=54{,}03\\,\\%$' },
    { id: 'q5', onderwerp: 'Kansen met GeoGebra', pt: 2, gg: 'rekenwerk', opgave: 'De massa $X$ (in g) van een tandwiel is $N(80;\\,5)$ verdeeld. Bereken in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: '$P(X>88)=$', ok: '5.48', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(74<X<82)=$', ok: '54.04', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      uitwerking: '$X\\sim N(80;\\,5)$\n$P(X>88)\\approx 5{,}48\\,\\%$\n$P(74<X<82)\\approx 54{,}04\\,\\%$' },
    { id: 'q6', onderwerp: 'Grens met GeoGebra', pt: 1, gg: 'rekenwerk', opgave: 'Zelfde verdeling $X\\sim N(80;\\,5)$. De 15 % zwaarste tandwielen worden apart gehouden. Vanaf welke massa? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Massa (in g):', ok: '85.18', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: 'De 15 % zwaarste liggen rechts: $P(X>a)=0{,}15$, dus $P(X<a)=0{,}85$.',
      uitwerking: '$P(X>a)=0{,}15\\iff a\\approx 85{,}18$ g' },
    { id: 'q7', onderwerp: 'Symmetrisch interval', pt: 2, gg: 'rekenwerk', opgave: 'De diameter $X$ (in mm) van een bout is $N(40;\\,0{,}6)$ verdeeld. Tussen welke grenzen, symmetrisch rond het gemiddelde, ligt 90 % van de bouten? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'van (mm):', ok: '39.01', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'getal', label: 'tot (mm):', ok: '40.99', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: 'Er blijft 10 % over, dus 5 % aan elke kant.',
      uitwerking: '$P(X<a)=0{,}05\\iff a\\approx 39{,}01$\n$P(X>b)=0{,}05\\iff b\\approx 40{,}99$\nOpl: $[39{,}01\\,;\\,40{,}99]$' },
    { id: 'q11', onderwerp: 'Nieuw gemiddelde', pt: 2, opgave: 'Een machine vult potten verf. Het volume is normaal verdeeld met $\\sigma=0{,}05$ liter. Op welk gemiddelde moet ze staan zodat maar 10 % van de potten minder dan 2,5 liter bevat? Gebruik $P(Z<-1{,}28)=0{,}10$.',
      velden: [
        { type: 'getal', label: 'In liter is $\\mu=$', ok: '2.564', tol: 0.0011, hulp: 'Typ een getal met 3 decimalen.', check: { waarde: '2.5+1.28*0.05' } }
      ],
      tip: '$z=\\dfrac{x-\\mu}{\\sigma}$',
      uitwerking: '$P(X<2{,}5)=0{,}10$ met $X\\sim N(\\mu;\\,0{,}05)$\n$\\dfrac{2{,}5-\\mu}{0{,}05}=-1{,}28\\iff 2{,}5-\\mu=-0{,}064\\iff\\mu=2{,}564$ liter' }
  ]
});
