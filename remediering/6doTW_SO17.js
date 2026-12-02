REM_REGISTREER({
  klas: '6doTW', id: 'SO17', titel: 'SO 17 Binomiale verdeling, hypothesetoetsen en betrouwbaarheidsintervallen',
  leerstof: 'Binomiale verdeling, verwachtingswaarde en variantie, een hypothesetoets en een betrouwbaarheidsinterval voor een proportie.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'Formule van de binomiale verdeling', pt: 2, gg: 'rekenwerk', opgave: 'Een lasrobot maakt bij elke las met kans 0,9 een goede las, onafhankelijk van de andere. $X$ = het aantal goede lassen op 10.',
      velden: [
        { type: 'mc', ok: 3, opties: ['$P(X=8)=(0{,}9)^8\\cdot(0{,}1)^2$', '$P(X=8)=C^8_{10}\\cdot(0{,}9)^2\\cdot(0{,}1)^8$', '$P(X=8)=10\\cdot(0{,}9)^8$', '$P(X=8)=C^8_{10}\\cdot(0{,}9)^8\\cdot(0{,}1)^2$'], waarom: ['Je vergat het aantal volgordes $C^8_{10}$.', 'De exponenten zijn verwisseld: 8 goede lassen met kans 0,9.', 'Dit is geen binomiale kans.', ''] },
        { type: 'getal', label: '$P(X=8)$ in %:', ok: '19.37', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: '$P(X=i)=C^i_n\\cdot p^i\\cdot q^{n-i}$',
      uitwerking: '$X\\sim B(10;\\,0{,}9)$\n$P(X=8)=C^8_{10}\\cdot(0{,}9)^8\\cdot(0{,}1)^2\\approx 19{,}37\\,\\%$' },
    { id: 'q3', onderwerp: 'Verwachtingswaarde en standaardafwijking', pt: 2, opgave: '$X\\sim B(100;\\,0{,}2)$.',
      velden: [
        { type: 'getal', label: '$\\mu=E[X]=$', ok: '20', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\sigma=$', ok: '4', hulp: 'Typ een getal.', check: { waarde: 'sqrt(100*0.2*0.8)' } }
      ],
      tip: '$\\mu=np$ en $\\sigma=\\sqrt{npq}$',
      uitwerking: '$\\mu=n\\cdot p=100\\cdot 0{,}2=20$\n$\\sigma=\\sqrt{n\\cdot p\\cdot q}=\\sqrt{100\\cdot 0{,}2\\cdot 0{,}8}=\\sqrt{16}=4$' },
    { id: 'q4', onderwerp: 'Kansspel', pt: 3, opgave: 'Bij een spel is de winst $X$ (in euro) verdeeld volgens:\n$\\begin{array}{c|ccc} x_i & -2 & 1 & 5\\\\ \\hline p_i & \\frac{1}{2} & \\frac{1}{3} & \\frac{1}{6}\\end{array}$\nWerk met breuken.',
      velden: [
        { type: 'getal', label: '$E[X]=$', ok: '1/6', hulp: 'Typ een breuk.', check: { waarde: '-2/2+1/3+5/6' } },
        { type: 'getal', label: '$\\text{Var}[X]=$', ok: '233/36', hulp: 'Typ een breuk.', check: { waarde: '4/2+1/3+25/6-1/36' } }
      ],
      tip: '$\\text{Var}[X]=\\sum x_i^2p_i-\\mu^2$',
      uitwerking: '$E[X]=-2\\cdot\\dfrac{1}{2}+1\\cdot\\dfrac{1}{3}+5\\cdot\\dfrac{1}{6}=-1+\\dfrac{1}{3}+\\dfrac{5}{6}=\\dfrac{1}{6}$\n$\\text{Var}[X]=\\sum x_i^2p_i-\\mu^2=4\\cdot\\dfrac{1}{2}+1\\cdot\\dfrac{1}{3}+25\\cdot\\dfrac{1}{6}-\\left(\\dfrac{1}{6}\\right)^2=\\dfrac{13}{2}-\\dfrac{1}{36}=\\dfrac{233}{36}$' },
    { id: 'q8', onderwerp: 'Hypothesetoets voor een proportie', pt: 3, gg: 'rekenwerk', opgave: 'Men beweert dat 50 % van de bestuurders handenvrij belt. Een onderzoeker denkt dat het **meer** is. In een steekproef van 400 bestuurders zijn het er 220.',
      velden: [
        { type: 'kies', label: 'Hypothesen:', opties: ['H₀: p = 0,50 en Hₐ: p > 0,50', 'H₀: p = 0,50 en Hₐ: p < 0,50', 'H₀: p > 0,50 en Hₐ: p = 0,50'], ok: 'H₀: p = 0,50 en Hₐ: p > 0,50' },
        { type: 'getal', label: 'p-waarde in % (gebruik $\\hat{P}\\sim N(0{,}50;\\,0{,}025)$):', ok: '2.28', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'kies', label: 'Besluit (α = 5 %):', opties: ['we verwerpen H₀', 'we verwerpen H₀ niet'], ok: 'we verwerpen H₀' }
      ],
      tip: 'Bereken eerst de proportie in de steekproef.',
      uitwerking: '$H_0$: $p=0{,}50$ en $H_a$: $p>0{,}50$; $\\hat{p}=\\dfrac{220}{400}=0{,}55$\n$P(\\hat{P}>0{,}55)\\approx 2{,}28\\,\\%<5\\,\\%$: we verwerpen $H_0$\nBesluit: er is voldoende bewijs dat meer dan 50 % handenvrij belt.' },
    { id: 'q10', onderwerp: 'Betrouwbaarheidsinterval', pt: 2, gg: 'rekenwerk', opgave: 'Van 400 klanten zijn er 256 tevreden. Bepaal met GeoGebra het 95 %-betrouwbaarheidsinterval voor de proportie, op 4 decimalen.',
      velden: [
        { type: 'getal', label: 'van:', ok: '0.5930', tol: 0.00011100000000000001, hulp: 'Typ een getal met 4 decimalen.' },
        { type: 'getal', label: 'tot:', ok: '0.6870', tol: 0.00011100000000000001, hulp: 'Typ een getal met 4 decimalen.' },
        { type: 'mc', ok: 1, opties: ['95 % van de klanten is tevreden.', 'Op basis van deze steekproef kunnen we met 95 % betrouwbaarheid besluiten dat het werkelijke percentage tevreden klanten in dit interval ligt.', 'Precies 64 % van alle klanten is tevreden.'], label: 'Juiste antwoordzin:', waarom: ['95 % is de betrouwbaarheid.', '', '64 % is enkel het resultaat van de steekproef.'] }
      ],
      uitwerking: '$\\hat{p}=\\dfrac{256}{400}=0{,}64$, voorwaarden ok\nGeoGebra: $[0{,}5930\\,;\\,0{,}6870]$\nOp basis van deze steekproef kunnen we met 95 % betrouwbaarheid besluiten dat tussen $59{,}30\\,\\%$ en $68{,}70\\,\\%$ van de klanten tevreden is.' }
  ]
});
