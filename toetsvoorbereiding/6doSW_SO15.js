REM_REGISTREER({
  klas: '6doSW', id: 'SO15', titel: 'SO 9 De normale verdeling',
  leerstof: 'Normaliteit nagaan met de 68-95-99,7-regel, kansen en grenzen met GeoGebra, een kans met de tabel van de standaardnormale verdeling, een nieuw gemiddelde via Z, en z-scores vergelijken.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Normaliteit nagaan', pt: 2,
      opgave: 'Van 25 metingen liggen er 21 in $[\\overline{x}-s\\,;\\,\\overline{x}+s]$, 22 in $[\\overline{x}-2s\\,;\\,\\overline{x}+2s]$ en 25 in $[\\overline{x}-3s\\,;\\,\\overline{x}+3s]$.',
      velden: [
        { type: 'getal', label: 'Percentage in $[\\overline{x}-s\\,;\\,\\overline{x}+s]$:', ok: '84', hulp: 'Typ een percentage zonder het teken %.' },
        { type: 'getal', label: 'Percentage in $[\\overline{x}-2s\\,;\\,\\overline{x}+2s]$:', ok: '88', hulp: 'Typ een percentage zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['de metingen zijn (ongeveer) normaal verdeeld', 'de metingen zijn niet normaal verdeeld'], ok: 'de metingen zijn niet normaal verdeeld' }
      ],
      tip: 'Reken elk aantal om naar een percentage van 25 en vergelijk met 68 %, 95 % en 99,7 %. Eén percentage dat duidelijk te laag is, volstaat om "niet normaal" te besluiten.',
      uitwerking: 'in $[\\overline{x}-s\\,;\\,\\overline{x}+s]$: $\\dfrac{21}{25}=84\\ \\%>68\\ \\%$ ok\nin $[\\overline{x}-2s\\,;\\,\\overline{x}+2s]$: $\\dfrac{22}{25}=88\\ \\%<95\\ \\%$ niet ok\nin $[\\overline{x}-3s\\,;\\,\\overline{x}+3s]$: $\\dfrac{25}{25}=100\\ \\%>99{,}7\\ \\%$ ok\nBesluit: de metingen zijn niet normaal verdeeld.',
      les: 'Normaal verdeeld enkel als alle drie de percentages rond of boven 68 %, 95 % en 99,7 % liggen.' },
    { id: 'q2', onderwerp: 'Kansen met GeoGebra', pt: 3, gg: 'rekenwerk',
      opgave: 'De wachttijd $X$ (in minuten) aan een attractie in een pretpark is normaal verdeeld: $X\\sim N(35;\\,6)$. Bereken met GeoGebra. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: '$P(X>45)$:', ok: '4.78', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(30<X<40)$:', ok: '59.53', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: 'GeoGebra: Kansrekening → Normale verdeling, $\\mu=35$ en $\\sigma=6$. Kies het juiste venster: rechts begrensd, links begrensd of tussen twee grenzen.',
      uitwerking: '$X\\sim N(35;\\,6)$\n$P(X>45)=4{,}78\\ \\%$\n$P(30<X<40)=59{,}53\\ \\%$' },
    { id: 'q3', onderwerp: 'Een grens met GeoGebra', pt: 2, gg: 'rekenwerk',
      opgave: 'Zelfde attractie: $X\\sim N(35;\\,6)$. Vanaf welke wachttijd behoor je tot de 15 % langste wachttijden? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Vanaf (in minuten):', ok: '41.22', tol: 0.0111, hulp: 'Typ een getal, afgerond op 2 decimalen.' }
      ],
      tip: '"De 15 % langste" ligt rechts: $P(X>a)=0{,}15$. In GeoGebra vul je de kans in en lees je de grens af.',
      uitwerking: '$P(X>a)=0{,}15$\n$\\iff a=41{,}22$ minuten',
      les: 'De 15 % langste: $P(X>a)=0{,}15$, niet $P(X<a)=0{,}15$.' },
    { id: 'q4', onderwerp: 'Kans met de tabel', pt: 2,
      opgave: 'Zelfde attractie: $X\\sim N(35;\\,6)$. Bereken $P(X>26)$ zonder GeoGebra, met de standaardnormale verdeling. Je mag gebruiken: $P(Z<1{,}4)=0{,}9192$; $P(Z<1{,}5)=0{,}9332$; $P(Z<1{,}6)=0{,}9452$.',
      velden: [
        { type: 'getal', label: '$z=\\dfrac{26-35}{6}=$', ok: '-1.5', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$P(X>26)$ in %:', ok: '93.32', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: 'Reken eerst $z$ uit. Gebruik dan de symmetrie van de klokcurve: $P(Z>-1{,}5)=P(Z<1{,}5)$.',
      uitwerking: '$P(X>26)=P\\left(Z>\\dfrac{26-35}{6}\\right)$\n$=P(Z>-1{,}5)$\n$=P(Z<1{,}5)$ (symmetrie)\n$=0{,}9332=93{,}32\\ \\%$',
      les: 'Een negatieve $z$ zoek je niet rechtstreeks: gebruik de symmetrie.' },
    { id: 'q5', onderwerp: 'Nieuw gemiddelde via Z', pt: 3, gg: 'rekenwerk',
      opgave: 'Een machine vult potjes yoghurt. De inhoud is normaal verdeeld met $\\sigma=3$ g. Op welk gemiddelde $\\mu$ moet de machine ingesteld worden zodat maar 2 % van de potjes minder dan 125 g bevat? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: '$\\mu=$', ok: '131.16', tol: 0.015, hulp: 'Typ een getal, afgerond op 2 decimalen.' }
      ],
      tip: 'Schrijf $P(X<125)=0{,}02$ met $Z$: $P\\left(Z<\\dfrac{125-\\mu}{3}\\right)=0{,}02$. Zoek met GeoGebra $N(0;\\,1)$ de $z$-waarde met kans 0,02 links ervan.',
      uitwerking: '$P(X<125)=0{,}02$\n$\\iff P\\left(Z<\\dfrac{125-\\mu}{3}\\right)=0{,}02$\n$\\iff \\dfrac{125-\\mu}{3}=-2{,}05$ (GeoGebra, $N(0;\\,1)$)\n$\\iff 125-\\mu=-6{,}15$\n$\\iff \\mu=131{,}15$ g\n(Met de niet-afgeronde $z=-2{,}0537$ vind je $131{,}16$ g; beide zijn goed.)',
      les: 'Links van het gemiddelde is $z$ negatief.' },
    { id: 'q6', onderwerp: 'z-scores vergelijken', pt: 2,
      opgave: 'Lien haalt 72 op een toets waar de punten normaal verdeeld zijn met $\\mu=65$ en $\\sigma=5$. Sam haalt 15 op een andere toets met $\\mu=12$ en $\\sigma=2$. Wie scoort relatief het best?',
      velden: [
        { type: 'getal', label: '$z$-score van Lien:', ok: '1.4', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$z$-score van Sam:', ok: '1.5', hulp: 'Typ een getal.' },
        { type: 'kies', label: 'Relatief het best scoort', opties: ['Lien', 'Sam'], ok: 'Sam' }
      ],
      tip: '$z=\\dfrac{x-\\mu}{\\sigma}$. De grootste $z$-score is relatief de beste prestatie (hier is meer punten beter).',
      uitwerking: 'Lien: $z=\\dfrac{72-65}{5}=\\dfrac{7}{5}=1{,}40$\nSam: $z=\\dfrac{15-12}{2}=\\dfrac{3}{2}=1{,}50$\n$1{,}50>1{,}40$ → Sam scoort relatief het best.' }
  ]
});
