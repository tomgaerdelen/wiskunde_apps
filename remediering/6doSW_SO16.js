REM_REGISTREER({
  klas: '6doSW', id: 'SO16', titel: 'SO 16 Hypothesetoetsen en betrouwbaarheidsintervallen',
  leerstof: 'Verdeling van het steekproefgemiddelde, voorwaarden voor een proportie, hypothesen opstellen, een hypothesetoets en een betrouwbaarheidsinterval voor een proportie.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'Verdeling van het steekproefgemiddelde', pt: 1, opgave: 'De massa van een bal is gemiddeld 250 g met standaardafwijking 6 g. Je neemt een steekproef van 36 ballen. Dan is $\\overline{X}\\sim N(\\mu;\\,\\sigma)$ met',
      velden: [
        { type: 'getal', label: '$\\mu=$', ok: '250', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\sigma=$', ok: '1', hulp: 'Typ een getal.', check: { waarde: '6/sqrt(36)' } }
      ],
      tip: 'De standaardafwijking van het steekproefgemiddelde is $\\dfrac{\\sigma}{\\sqrt{n}}$.',
      uitwerking: '$\\overline{X}\\sim N\\left(250;\\,\\dfrac{6}{\\sqrt{36}}\\right)=N(250;\\,1)$' },
    { id: 'q4', onderwerp: 'Voorwaarden voor een proportie', pt: 1, opgave: '40 % van de leden van een club is jonger dan 18 jaar. Je neemt een steekproef van 150 leden: $p=0{,}40$ en $n=150$. Controleer de voorwaarden.',
      velden: [
        { type: 'matrix', label: '', kol: 3, ok: ['150', '60', '90'], kop: ['n', 'n\\cdot p', 'n(1-p)'] },
        { type: 'kies', label: 'Besluit:', opties: ['alle voorwaarden zijn voldaan', 'niet alle voorwaarden zijn voldaan'], ok: 'alle voorwaarden zijn voldaan' }
      ],
      uitwerking: '$n=150\\geq 30$, $n\\cdot p=60\\geq 10$, $n(1-p)=90\\geq 10$: ok' },
    { id: 'q5', onderwerp: 'Hypothesen opstellen', pt: 1, opgave: 'Een school zegt dat 20 % van haar leerlingen te laat komt. Na een actie denkt de directie dat dit **minder** geworden is. Van 400 leerlingen kwamen er 64 te laat.',
      velden: [
        { type: 'kies', label: 'De juiste hypothesen:', opties: ['H₀: p = 0,20 en Hₐ: p < 0,20', 'H₀: p = 0,20 en Hₐ: p > 0,20', 'H₀: p < 0,20 en Hₐ: p = 0,20', 'H₀: p = 0,16 en Hₐ: p < 0,16'], ok: 'H₀: p = 0,20 en Hₐ: p < 0,20' },
        { type: 'getal', label: 'De steekproefproportie: $\\hat{p}=$', ok: '0.16', hulp: 'Typ een decimaal getal.' }
      ],
      tip: 'In de nulhypothese staat altijd een gelijkheid (de oude bewering).',
      uitwerking: '$H_0$: $p=0{,}20$ en $H_a$: $p<0{,}20$\n$\\hat{p}=\\dfrac{64}{400}=0{,}16$' },
    { id: 'q11', onderwerp: 'Hypothesetoets voor een gemiddelde', pt: 3, gg: 'rekenwerk', opgave: 'Volgens de fabrikant bevat een energiereep gemiddeld 20 g eiwit. Men denkt dat het meer is. Bij 64 repen vindt men $\\overline{x}=21{,}1$ g en $s=4$ g. Dus $H_0$: $\\mu=20$ en $H_a$: $\\mu>20$.',
      velden: [
        { type: 'getal', label: '$\\overline{X}\\sim N(20;\\,\\sigma)$ met $\\sigma=$', ok: '0.5', hulp: 'Typ een decimaal getal.', check: { waarde: '4/sqrt(64)' } },
        { type: 'getal', label: 'p-waarde in %:', ok: '1.39', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'kies', label: 'Besluit (met α = 5 %):', opties: ['H₀ verwerpen: voldoende bewijs dat het meer is', 'H₀ niet verwerpen: onvoldoende bewijs dat het meer is'], ok: 'H₀ verwerpen: voldoende bewijs dat het meer is' }
      ],
      tip: 'De standaardafwijking van $\\overline{X}$ is $\\dfrac{s}{\\sqrt{n}}$.',
      uitwerking: '$n=64\\geq 30$, dus $\\overline{X}\\sim N\\left(20;\\,\\dfrac{4}{\\sqrt{64}}\\right)=N(20;\\,0{,}5)$\np-waarde $=P(\\overline{X}>21{,}1)\\approx 1{,}39\\,\\%$ (GeoGebra)\n$1{,}39\\,\\%<5\\,\\%$: $H_0$ verwerpen. Er is voldoende bewijs dat een reep gemiddeld meer dan 20 g eiwit bevat.' },
    { id: 'q9', onderwerp: 'Betrouwbaarheidsinterval', pt: 2, gg: 'rekenwerk', opgave: 'Van 200 ondervraagde sporters drinken er 144 water tijdens een wedstrijd. Bepaal met GeoGebra het 95 %-betrouwbaarheidsinterval voor de proportie. Rond af op 4 decimalen.',
      velden: [
        { type: 'getal', label: 'van:', ok: '0.6578', tol: 0.00015, hulp: 'Typ een getal met 4 decimalen.' },
        { type: 'getal', label: 'tot:', ok: '0.7822', tol: 0.00015, hulp: 'Typ een getal met 4 decimalen.' }
      ],
      tip: 'GeoGebra: Kansrekening, Statistiek, "Z schatting van proportie".',
      uitwerking: 'GeoGebra: Z schatting van proportie met 144 successen, $n=200$, niveau 0,95\n$[0{,}6578\\,;\\,0{,}7822]$' }
  ]
});
