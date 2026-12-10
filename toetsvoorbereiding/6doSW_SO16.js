REM_REGISTREER({
  klas: '6doSW', id: 'SO16', titel: 'SO 10 Hypothesetoetsen en betrouwbaarheidsintervallen',
  leerstof: 'Steekproevenverdeling van een gemiddelde en van een proportie (met voorwaarden), een hypothesetoets voor een proportie en voor een gemiddelde (H₀, Hₐ, p-waarde, besluit), en een 95%-betrouwbaarheidsinterval voor een proportie (GeoGebra en cursus toegelaten).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Verdeling van het steekproefgemiddelde', pt: 2,
      opgave: 'De hoogte van zonnebloemen van een bepaalde soort is gemiddeld 180 cm met een standaardafwijking van 27 cm. Je neemt een aselecte steekproef van 81 zonnebloemen. Dan is $\\overline{X}\\sim N(\\mu;\\,\\sigma_{\\overline{X}})$ met',
      velden: [
        { type: 'getal', label: '$\\mu=$', ok: '180', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\sigma_{\\overline{X}}=\\dfrac{\\sigma}{\\sqrt{n}}=$', ok: '3', hulp: 'Typ een getal.' }
      ],
      tip: 'Het gemiddelde blijft hetzelfde. De standaardafwijking deel je door $\\sqrt{n}$ (want $n=81\\geq 30$).',
      uitwerking: '$n=81\\geq 30$, dus $\\overline{X}\\sim N\\left(\\mu;\\,\\dfrac{\\sigma}{\\sqrt{n}}\\right)$\n$\\mu=180$ cm en $\\dfrac{\\sigma}{\\sqrt{n}}=\\dfrac{27}{\\sqrt{81}}=\\dfrac{27}{9}=3$ cm\n$\\overline{X}\\sim N(180;\\,3)$' },
    { id: 'q2', onderwerp: 'Verdeling van de steekproefproportie', pt: 2, gg: 'rekenwerk',
      opgave: '30 % van de werkende inwoners van een stad fietst naar het werk. Je neemt een steekproef van 120 werkende inwoners: $p=0{,}30$ en $n=120$. Controleer de voorwaarden en geef de verdeling van $\\hat{p}$.',
      velden: [
        { type: 'getal', label: '$n\\cdot p=$', ok: '36', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$n(1-p)=$', ok: '84', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\sigma_{\\hat{p}}=\\sqrt{\\dfrac{p(1-p)}{n}}=$', ok: '0.0418', tol: 0.00011, hulp: 'Typ een getal, afgerond op 4 decimalen.' }
      ],
      tip: 'Voorwaarden: $n\\geq 30$, $n\\cdot p\\geq 10$ en $n(1-p)\\geq 10$. Dan is $\\hat{p}\\sim N\\left(p;\\,\\sqrt{\\dfrac{p(1-p)}{n}}\\right)$.',
      uitwerking: 'Voorwaarden: $n=120\\geq 30$, $n\\cdot p=120\\cdot 0{,}30=36\\geq 10$, $n(1-p)=120\\cdot 0{,}70=84\\geq 10$ → ok\n$\\sigma_{\\hat{p}}=\\sqrt{\\dfrac{0{,}30\\cdot 0{,}70}{120}}=0{,}0418$\n$\\hat{p}\\sim N(0{,}30;\\,0{,}0418)$' },
    { id: 'q3', onderwerp: 'Hypothesetoets voor een proportie', pt: 3, gg: 'rekenwerk',
      opgave: 'Een gemeente beweert dat 70 % van haar inwoners tevreden is over het afvalbeleid. Een buurtcomité denkt dat het **minder** is. Van 250 willekeurig ondervraagde inwoners zijn er 160 tevreden. Gebruik het 5%-significantieniveau.',
      velden: [
        { type: 'mc', label: '$H_0$: $p=0{,}70$ en $H_a$:', ok: 0, opties: ['$p<0{,}70$', '$p>0{,}70$', '$p\\neq 0{,}70$'], waarom: ['', 'Neen: het comité denkt dat het aandeel kleiner is.', 'Neen: het comité denkt in één richting (minder), dus eenzijdig.'] },
        { type: 'getal', label: 'p-waarde in %:', ok: '1.92', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['we verwerpen H₀', 'we verwerpen H₀ niet'], ok: 'we verwerpen H₀' }
      ],
      tip: 'Het comité denkt "minder": $H_a$ is eenzijdig naar links. Reken $\\hat{p}=\\dfrac{160}{250}$ uit. De p-waarde is $P(\\hat{p}<0{,}64)$ in de verdeling van $\\hat{p}$ als $H_0$ waar is.',
      uitwerking: '• $H_0$: $p=0{,}70$ en $H_a$: $p<0{,}70$\n• Voorwaarden: $n=250\\geq 30$, $n\\cdot p=175\\geq 10$, $n(1-p)=75\\geq 10$ → ok\n• $\\hat{p}\\sim N\\left(0{,}70;\\,\\sqrt{\\dfrac{0{,}70\\cdot 0{,}30}{250}}\\right)=N(0{,}70;\\,0{,}0290)$\n• p-waarde: $P(\\hat{p}<0{,}64)$ want $\\dfrac{160}{250}=0{,}64$\n$=1{,}92\\ \\%$ (GeoGebra) $<5\\ \\%$, dus we verwerpen $H_0$.\n• Besluit: er is voldoende bewijs dat minder dan 70 % van de inwoners tevreden is over het afvalbeleid.',
      les: 'Verwerp je $H_0$, dan schrijf je het besluit in woorden in de context.' },
    { id: 'q4', onderwerp: 'Hypothesetoets voor een gemiddelde', pt: 3, gg: 'rekenwerk',
      opgave: 'Een fabrikant zegt dat een zak strooizout gemiddeld 20 kg weegt. Een consumentenorganisatie denkt dat het **minder** is. Ze weegt 50 zakken: gemiddeld $\\overline{x}=19{,}85$ kg met $s=0{,}75$ kg. Dus $H_0$: $\\mu=20$ en $H_a$: $\\mu<20$. Gebruik het 5%-significantieniveau.',
      velden: [
        { type: 'getal', label: '$\\sigma_{\\overline{X}}=\\dfrac{s}{\\sqrt{n}}$ (4 decimalen):', ok: '0.1061', tol: 0.00011, hulp: 'Typ een getal, afgerond op 4 decimalen.' },
        { type: 'getal', label: 'p-waarde in %:', ok: '7.86', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['we verwerpen H₀', 'we verwerpen H₀ niet'], ok: 'we verwerpen H₀ niet' }
      ],
      tip: '$n=50\\geq 30$, dus $\\overline{X}\\sim N\\left(20;\\,\\dfrac{s}{\\sqrt{n}}\\right)$. De p-waarde is $P(\\overline{X}<19{,}85)$. Vergelijk met 5 %.',
      uitwerking: '• Voorwaarde: $n=50\\geq 30$ → ok\n• $\\overline{X}\\sim N\\left(20;\\,\\dfrac{0{,}75}{\\sqrt{50}}\\right)=N(20;\\,0{,}1061)$\n• p-waarde: $P(\\overline{X}<19{,}85)=7{,}86\\ \\%$ (GeoGebra) $>5\\ \\%$, dus we verwerpen $H_0$ niet.\n• Besluit: er is onvoldoende bewijs dat een zak strooizout gemiddeld minder dan 20 kg weegt.',
      les: 'Verwerp je $H_0$ niet, dan is $H_0$ niet "bewezen": er is enkel onvoldoende bewijs voor $H_a$.' },
    { id: 'q5', onderwerp: 'Betrouwbaarheidsinterval', pt: 2, gg: 'rekenwerk',
      opgave: 'Van 320 willekeurig gekozen leerlingen ontbijten er 208 elke schooldag. Bepaal met GeoGebra het 95%-betrouwbaarheidsinterval voor de proportie leerlingen die elke schooldag ontbijten. Rond af op 4 decimalen.',
      velden: [
        { type: 'matrix', label: 'Het interval:', kol: 2, ok: ['0.5977', '0.7023'], kop: ['\\text{ondergrens}', '\\text{bovengrens}'], tol: 0.00011 }
      ],
      tip: '$\\hat{p}=\\dfrac{208}{320}$. GeoGebra: Kansrekening → Statistiek → Z schatting van proportie (Successen 208, $N=320$, niveau 0,95).',
      uitwerking: '$\\hat{p}=\\dfrac{208}{320}=0{,}65$\nGeoGebra (Z schatting van proportie): $[0{,}5977\\,;\\,0{,}7023]$\nOp basis van deze steekproef kunnen we met 95 % betrouwbaarheid besluiten dat tussen 59,77 % en 70,23 % van de leerlingen elke schooldag ontbijt.',
      les: 'Zeg "met 95 % betrouwbaarheid", niet "met 95 % kans".' }
  ]
});
