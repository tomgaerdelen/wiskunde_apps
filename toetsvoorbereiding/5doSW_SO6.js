REM_REGISTREER({
  klas: '5doSW', id: 'SO6', titel: 'SO 1 Exponentiële functies en logaritmen',
  leerstof: 'Groeifactoren omvormen, terugrekenen, een groeipercentage zoeken, een exponentiële functie in context, een voorschrift uit een grafiek en logaritmen berekenen.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Groeifactoren omvormen', pt: 4, gg: 'rekenwerk', opgave: 'Vul aan. Rond groeifactoren af op 4 decimalen en percentages op 2 decimalen.',
      velden: [
        { type: 'getal', label: '• Een dagelijkse groeifactor van $0{,}96$ komt overeen met een wekelijkse groeifactor van', ok: '0.7514', tol: 6e-05, hulp: 'Groeifactor op 4 decimalen.', check: { waarde: '0.96^7' } },
        { type: 'getal', label: '• Een maandelijkse groei van 2,5 % komt overeen met een jaarlijkse groei van (in %)', ok: '34.49', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1.025^12-1)*100' } },
        { type: 'getal', label: '• Een jaarlijkse afname van 25 % komt overeen met een maandelijkse afname van (in %)', ok: '2.37', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1-0.75^(1/12))*100' } },
        { type: 'getal', label: '• Een groei van 60 % per dag komt overeen met een groei per uur van (in %)', ok: '1.98', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1.6^(1/24)-1)*100' } }
      ],
      tip: 'Schrijf eerst de groeifactor. Een langere periode: verhef tot een macht. Een kortere periode: verhef tot een breuk, bv. $a^{\\frac{1}{12}}$.',
      uitwerking: '• $a_{1w}=a_{7d}=0{,}96^7\\approx 0{,}7514$\n• $a_{1j}=a_{12m}=1{,}025^{12}\\approx 1{,}3449$, dus $+34{,}49\\,\\%$\n• $a_{1m}=a_{\\frac{1}{12}j}=0{,}75^{\\frac{1}{12}}\\approx 0{,}9763$, dus $-2{,}37\\,\\%$\n• $a_{1u}=a_{\\frac{1}{24}d}=1{,}60^{\\frac{1}{24}}\\approx 1{,}0198$, dus $+1{,}98\\,\\%$',
      les: 'Deel een percentage nooit door het aantal perioden: reken altijd met de groeifactor.' },
    { id: 'q2', onderwerp: 'Terugrekenen', pt: 2, gg: 'rekenwerk', opgave: 'Aan een mountainbiketocht doen dit jaar 1 715 mensen mee. De voorbije 3 jaar daalde het aantal deelnemers telkens met 5 %. Hoeveel deelnemers waren er 3 jaar geleden? Rond af op een geheel getal.',
      velden: [ { type: 'getal', label: 'Aantal deelnemers:', ok: '2000', tol: 0.5, hulp: 'Typ een geheel getal.' } ],
      tip: 'Noem het aantal van 3 jaar geleden $b$. Dan is $b\\cdot a^3=1715$. Wat is $a$ bij een daling van 5 %?',
      uitwerking: '$a=1-0{,}05=0{,}95$\n$b\\cdot 0{,}95^3=1715$\n$\\iff b=\\dfrac{1715}{0{,}95^3}$\n$\\iff b\\approx 2000$' },
    { id: 'q3', onderwerp: 'Groeipercentage zoeken', pt: 2, gg: 'rekenwerk', opgave: 'Het aantal luisteraars van een podcast over sport is op 7 weken tijd verviervoudigd, met elke week hetzelfde groeipercentage. Hoeveel procent groei is dat per week? Rond af op 2 decimalen.',
      velden: [ { type: 'getal', label: 'Groei per week (in %):', ok: '21.9', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(4^(1/7)-1)*100' } } ],
      tip: 'De groeifactor per week is $a$. Verviervoudigd betekent $a^7=4$.',
      uitwerking: '$a^7=4$\n$\\iff a=\\sqrt[7]{4}$\n$\\iff a\\approx 1{,}2190$\nDus $+21{,}90\\,\\%$ per week.' },
    { id: 'q4', onderwerp: 'Exponentiële functie in GeoGebra', pt: 3, gg: 'grafisch', opgave: 'Na de aankomst van een wielerkoers wordt er steeds minder naar de koers gezocht op het internet. Het aantal zoekopdrachten per uur, $t$ dagen na de aankomst, is $N(t)=640\\cdot 0{,}82^t$. Gebruik GeoGebra.',
      velden: [
        { type: 'getal', label: 'Aantal zoekopdrachten per uur bij de aankomst:', ok: '640', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: 'Met hoeveel procent per dag daalt dit aantal?', ok: '18', hulp: 'Typ het getal zonder %.' },
        { type: 'getal', label: 'Na hoeveel volledige dagen zijn er voor het eerst minder dan 50 zoekopdrachten per uur?', ok: '13', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Teken $N$ en de rechte $y=50$ en zoek het snijpunt. Rond in deze context naar boven af.',
      uitwerking: '$N(0)=640$\n$a=0{,}82=1-0{,}18$, dus een daling van 18 % per dag\nSnijpunt van $y=640\\cdot 0{,}82^x$ en $y=50$: $x\\approx 12{,}85$\nNa 13 dagen zijn er voor het eerst minder dan 50 zoekopdrachten per uur.' },
    { id: 'q5', onderwerp: 'Voorschrift uit een grafiek (zonder laptop)', pt: 3, opgave: 'De grafiek hoort bij $f(x)=b\\cdot a^x+c$. De stippellijn is de asymptoot. Gebruik de asymptoot, het snijpunt met de $y$-as en het punt $B(1\\,,\\,-1)$.',
      fig: { x: [-2, 5], y: [-4, 6], krommen: [{ f: '4*(1/2)^x-3' }], stippel: [{ y: -3 }], punten: [{ x: 0, y: 1, t: 'Sy' }, { x: 1, y: -1, t: 'B' }] },
      velden: [
        { type: 'getal', label: '$c=$', ok: '-3' },
        { type: 'getal', label: '$b=$', ok: '4' },
        { type: 'getal', label: '$a=$', ok: '1/2', hulp: 'Een breuk typ je met /.' }
      ],
      tip: 'De asymptoot geeft $c$. Dan is $b$ de afstand (met teken) van de asymptoot tot het snijpunt met de $y$-as.',
      uitwerking: 'H.A.: $y=-3$, dus $c=-3$\nSy$(0\\,,\\,1)$: $b=1-(-3)=4$\n★ $f(x)=4\\cdot a^x-3$\n★ $f(1)=-1\\iff 4a-3=-1\\iff 4a=2\\iff a=\\dfrac{1}{2}$\nDus: $f(x)=4\\cdot\\left(\\dfrac{1}{2}\\right)^x-3$',
      les: '$b$ is niet de $y$-waarde van Sy, maar Sy min de asymptoot.' },
    { id: 'q6', onderwerp: 'Logaritmen berekenen (zonder laptop)', pt: 4, opgave: 'Bereken zonder GeoGebra. Schrijf voor jezelf telkens de controle ("want …").',
      velden: [
        { type: 'getal', label: '$\\log_4\\dfrac{1}{64}=$', ok: '-3', check: { waarde: 'ln(1/64)/ln(4)' } },
        { type: 'getal', label: '$\\log_6\\sqrt{216}=$', ok: '3/2', hulp: 'Een breuk typ je met /.', check: { waarde: 'ln(216)/2/ln(6)' } },
        { type: 'getal', label: '$\\log_{27}9=$', ok: '2/3', hulp: 'Een breuk typ je met /.', check: { waarde: 'ln(9)/ln(27)' } },
        { type: 'getal', label: '$\\log_{\\frac{1}{5}}125=$', ok: '-3', check: { waarde: 'ln(125)/ln(1/5)' } }
      ],
      tip: '$\\log_a x=y$ betekent $a^y=x$. Schrijf grondtal en argument als machten van hetzelfde getal.',
      uitwerking: '• $\\log_4\\dfrac{1}{64}=-3$ want $4^{-3}=\\dfrac{1}{64}$\n• $\\log_6\\sqrt{216}=\\log_6 6^{\\frac{3}{2}}=\\dfrac{3}{2}$ want $6^{\\frac{3}{2}}=\\sqrt{216}$\n• $\\log_{27}9=\\log_{3^3}3^2=\\dfrac{2}{3}$ want $27^{\\frac{2}{3}}=9$\n• $\\log_{\\frac{1}{5}}125=-3$ want $\\left(\\dfrac{1}{5}\\right)^{-3}=125$' }
  ]
});
