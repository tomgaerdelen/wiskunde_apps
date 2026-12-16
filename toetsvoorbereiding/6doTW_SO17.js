REM_REGISTREER({
  klas: '6doTW', id: 'SO17', titel: 'SO 9 Binomiale verdeling, hypothesetoetsen en betrouwbaarheidsintervallen',
  leerstof: 'Binomiale verdeling, verwachtingswaarde en variantie, steekproevenverdeling, hypothesetoets voor een gemiddelde en een betrouwbaarheidsinterval voor een proportie (GeoGebra toegelaten).', sem: 2, minuten: 30, scheiding: ';',
  vragen: [
    { id: 'q1', onderwerp: 'Binomiale verdeling', pt: 3, gg: 'rekenwerk',
      opgave: 'De kans dat een bout niet aan de norm voldoet, is $0{,}1$, onafhankelijk van de andere bouten. $X$ is het aantal afgekeurde bouten.',
      velden: [
        { type: 'getal', label: 'Bij 15 bouten: $P(X=2)$ in %:', ok: '26.69', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: 'Bij 25 bouten: $P(X\\geq 3)$ in %:', ok: '46.29', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: 'Bij 400 bouten, zonder ICT: $\\mu=$', ok: '40', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\sigma=$', ok: '6', check: { waarde: 'sqrt(400*0.1*0.9)' }, hulp: 'Typ een getal.' }
      ],
      tip: '$X\\sim B(n;\\,p)$. „Minstens 3” is het complement van „hoogstens 2”. $\\mu=np$ en $\\sigma=\\sqrt{np(1-p)}$.',
      uitwerking: 'Bij 15 bouten: $X\\sim B(15;\\,0{,}1)$, $P(X=2)\\approx 26{,}69\\,\\%$\nBij 25 bouten: $P(X\\geq 3)=1-P(X\\leq 2)\\approx 46{,}29\\,\\%$\nBij 400: $\\mu=400\\cdot 0{,}1=40$, $\\sigma=\\sqrt{400\\cdot 0{,}1\\cdot 0{,}9}=6$' },
    { id: 'q2', onderwerp: 'Kansverdeling en rekenregels', pt: 3,
      opgave: 'Een machine heeft per maand $X$ storingen: 0 met kans 0,7, 1 met kans 0,2 en 2 met kans 0,1. De maandelijkse onderhoudskost is $K=120+80X$ (in euro).',
      velden: [
        { type: 'getal', label: '$E[X]=$', ok: '0.4', check: { waarde: '0.2+2*0.1' }, hulp: 'Typ een getal.' },
        { type: 'getal', label: '$Var[X]=$', ok: '0.44', check: { waarde: '0.2+4*0.1-0.16' }, hulp: 'Typ een getal.' },
        { type: 'getal', label: '$E[K]=$', ok: '152', check: { waarde: '120+80*0.4' }, hulp: 'Typ een getal (euro).' }
      ],
      tip: '$Var[X]=E[X^2]-E^2[X]$. Voor de kost: $E[a+bX]=a+b\\,E[X]$.',
      uitwerking: '$E[X]=0\\cdot 0{,}7+1\\cdot 0{,}2+2\\cdot 0{,}1=0{,}4$\n$E[X^2]=1\\cdot 0{,}2+4\\cdot 0{,}1=0{,}6$\n$Var[X]=0{,}6-0{,}4^2=0{,}44$\n$E[K]=120+80\\cdot 0{,}4=152$ euro' },
    { id: 'q3', onderwerp: 'Steekproevenverdeling van een proportie', pt: 2, gg: 'rekenwerk',
      opgave: '36 % van de inwoners van een stad fietst elke dag. Je neemt een aselecte steekproef van 256 inwoners.',
      velden: [
        { type: 'getal', label: 'De standaardafwijking van $\\hat{p}$:', ok: '0.03', tol: 0.00011, check: { waarde: 'sqrt(0.36*0.64/256)' }, hulp: 'Typ een getal met 2 decimalen.' },
        { type: 'getal', label: 'Kans in % dat $\\hat{p}>0{,}40$:', ok: '9.12', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      tip: 'Controleer eerst de voorwaarden. Dan is $\\hat p\\sim N\\left(p;\\,\\sqrt{\\dfrac{p(1-p)}{n}}\\right)$.',
      uitwerking: '$n=256\\ge 30$, $np\\approx 92\\ge 10$, $n(1-p)\\approx 164\\ge 10$: ok\n$\\hat p\\sim N(0{,}36;\\,0{,}03)$\n$P(\\hat p>0{,}40)\\approx 9{,}12\\,\\%$' },
    { id: 'q4', onderwerp: 'Hypothesetoets voor een gemiddelde', pt: 3, gg: 'rekenwerk',
      opgave: 'Een vulmachine zou potten van 400 g vullen ($\\sigma=12$ g). Een controleur vermoedt dat de potten gemiddeld te weinig bevatten. In een steekproef van 36 potten is $\\bar{x}=396{,}5$ g. Toets met significantieniveau 5 %.',
      velden: [
        { type: 'kies', label: 'De alternatieve hypothese is', opties: ['Hₐ: μ < 400', 'Hₐ: μ > 400', 'Hₐ: μ ≠ 400'], ok: 'Hₐ: μ < 400' },
        { type: 'getal', label: 'p-waarde in %:', ok: '4.01', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'kies', label: 'Besluit:', opties: ['we verwerpen H₀', 'we verwerpen H₀ niet'], ok: 'we verwerpen H₀' }
      ],
      tip: 'Onder $H_0$ is $\\overline X\\sim N\\left(400;\\,\\dfrac{12}{\\sqrt{36}}\\right)$. „Te weinig” wijst op de linkerstaart.',
      uitwerking: '$H_0$: $\\mu=400$, $H_a$: $\\mu<400$; $n=36\\ge 30$\n$\\overline X\\sim N(400;\\,2)$\np-waarde: $P(\\overline X<396{,}5)\\approx 4{,}01\\,\\%<5\\,\\%$\nWe verwerpen $H_0$: de potten bevatten gemiddeld te weinig.' },
    { id: 'q5', onderwerp: 'Betrouwbaarheidsinterval', pt: 2, gg: 'rekenwerk',
      opgave: 'Van 340 willekeurig gekozen abonnees van een fitnesscentrum komen er 187 minstens twee keer per week. Bepaal het 95 %-betrouwbaarheidsinterval voor de proportie.',
      velden: [
        { type: 'matrix', label: 'Het interval:', kol: 2, ok: ['0.4971', '0.6029'], tol: 0.00011, kop: ['ondergrens', 'bovengrens'], hulp: 'Typ telkens een getal met 4 decimalen.' },
        { type: 'mc', label: 'Juiste antwoordzin:', ok: 0, opties: ['Op basis van deze steekproef kunnen we met 95 % betrouwbaarheid besluiten dat het werkelijke percentage in dit interval ligt.', 'Er is 95 % kans dat een abonnee twee keer per week komt.', 'In 95 % van de steekproeven is precies 55 % gevonden.'], waarom: ['', 'Dat gaat over één abonnee, niet over de populatie.', 'Het percentage van de steekproef varieert van steekproef tot steekproef.'] }
      ],
      tip: '$\\hat p=\\dfrac{187}{340}$. Interval: $\\hat p\\pm 1{,}96\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}$, of met ZSchattingProportie in GeoGebra.',
      uitwerking: '$\\hat p=0{,}55$, $n=340$; voorwaarden: $n\\hat p=187\\ge 10$, $n(1-\\hat p)=153\\ge 10$\n$[0{,}4971;\\ 0{,}6029]$\nAntwoordzin: we kunnen met 95 % betrouwbaarheid besluiten dat tussen 49,71 % en 60,29 % van de abonnees minstens twee keer per week komt.' }
  ]
});
