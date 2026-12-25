REM_REGISTREER({
  klas: '6doSW', id: 'SO15', titel: 'SO 9 De normale verdeling',
  leerstof: 'Normaliteit nagaan, kansen en grenzen met GeoGebra en met de tabel, symmetrisch interval en een nieuw gemiddelde.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q4', onderwerp: 'Normaliteit nagaan', pt: 2, opgave: 'In een dataset van 40 waarden liggen er 28 in $[\\overline{x}-s\\,;\\,\\overline{x}+s]$, 38 in $[\\overline{x}-2s\\,;\\,\\overline{x}+2s]$ en 40 in $[\\overline{x}-3s\\,;\\,\\overline{x}+3s]$.',
      velden: [
        { type: 'matrix', label: 'Percentages:', kol: 3, ok: ['70', '95', '100'], kop: ['1s', '2s', '3s'], hulp: 'Typ percentages zonder het teken %.' },
        { type: 'kies', label: 'Besluit: de data zijn', opties: ['bij benadering normaal verdeeld', 'niet normaal verdeeld'], ok: 'bij benadering normaal verdeeld' }
      ],
      tip: 'Vergelijk met de vuistregel 68 - 95 - 99,7.',
      uitwerking: '$\\dfrac{28}{40}=70\\,\\%>68\\,\\%$ ok\n$\\dfrac{38}{40}=95\\,\\%$ ok\n$\\dfrac{40}{40}=100\\,\\%>99{,}7\\,\\%$ ok\nBesluit: bij benadering normaal verdeeld.' },
    { id: 'q5', onderwerp: 'Kansen met GeoGebra', pt: 2, gg: 'rekenwerk', opgave: 'De lengte $X$ (in cm) van een groep is $N(172;\\,7)$ verdeeld. Bereken de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: '$P(X>180)=$', ok: '12.65', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(165<X<175)=$', ok: '50.72', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: 'GeoGebra: venster Kansrekening, normale verdeling, en kies de juiste kant.',
      uitwerking: '$X\\sim N(172;\\,7)$\n$P(X>180)=12{,}65\\,\\%$\n$P(165<X<175)=50{,}72\\,\\%$' },
    { id: 'q6', onderwerp: 'Grens met GeoGebra', pt: 1, gg: 'rekenwerk', opgave: 'Zelfde verdeling: $X\\sim N(172;\\,7)$. Vanaf welke lengte behoor je tot de 10 % grootste? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Lengte (in cm):', ok: '180.97', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: 'De 10 % grootste: de oppervlakte rechts van $a$ is 0,10.',
      uitwerking: '$P(X>a)=0{,}10\\iff a=180{,}97$ cm' },
    { id: 'q7', onderwerp: 'Met de tabel', pt: 2, opgave: '$X\\sim N(50;\\,4)$. Bereken $P(X<52{,}4)$ met de standaardnormale verdeling. Je mag gebruiken: $P(Z<0{,}5)=0{,}6915$; $P(Z<0{,}6)=0{,}7257$; $P(Z<0{,}7)=0{,}7580$.',
      velden: [
        { type: 'getal', label: '$z=$', ok: '0.6', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$P(X<52{,}4)$ in %:', ok: '72.57', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(X>52{,}4)$ in %:', ok: '27.43', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: '$z=\\dfrac{x-\\mu}{\\sigma}$',
      uitwerking: '$P(X<52{,}4)=P\\left(Z<\\dfrac{52{,}4-50}{4}\\right)=P(Z<0{,}6)=72{,}57\\,\\%$\n$P(X>52{,}4)=1-0{,}7257=27{,}43\\,\\%$' },
    { id: 'q8', onderwerp: 'Symmetrisch interval', pt: 2, gg: 'rekenwerk', opgave: 'De inhoud $X$ (in ml) van een drinkbus is $N(500;\\,12)$ verdeeld. Tussen welke twee waarden, symmetrisch rond het gemiddelde, ligt 95 % van de drinkbussen? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'van (ml):', ok: '476.48', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'getal', label: 'tot (ml):', ok: '523.52', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: 'Er blijft 5 % over: 2,5 % links en 2,5 % rechts.',
      uitwerking: '$P(X<a)=0{,}025\\iff a=476{,}48$\n$P(X>b)=0{,}025\\iff b=523{,}52$\nOpl: 95 % ligt in $[476{,}48\\,;\\,523{,}52]$.',
      les: 'Aan elke kant hoort 2,5 %, niet 5 %.' },
    { id: 'q10', onderwerp: 'Nieuw gemiddelde', pt: 3, opgave: 'Een machine vult zakjes sportvoeding. De massa is normaal verdeeld met $\\sigma=0{,}4$ g. Op welk gemiddelde $\\mu$ moet ze ingesteld worden zodat maar 5 % van de zakjes minder dan 10 g weegt? Gebruik $P(Z<-1{,}64)=0{,}05$ en rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: '$\\mu=$ (in g)', ok: '10.66', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: 'De grens 10 ligt links van het gemiddelde, dus de $z$-waarde is negatief.',
      uitwerking: '$P(X<10)=0{,}05\\iff P\\left(Z<\\dfrac{10-\\mu}{0{,}4}\\right)=0{,}05$\n$\\iff\\dfrac{10-\\mu}{0{,}4}=-1{,}64$\n$\\iff 10-\\mu=-0{,}656$\n$\\iff\\mu=10{,}656\\approx 10{,}66$ g' }
  ]
});
