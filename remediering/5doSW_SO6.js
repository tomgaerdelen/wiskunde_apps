REM_REGISTREER({
  klas: '5doSW', id: 'SO6', titel: 'SO 1 Exponentiële functies en logaritmen',
  leerstof: 'Groeifactoren omvormen, vraagstukken met exponentiële groei, grafieken van $b\\cdot a^x+c$ en logaritmen berekenen.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'Groeifactor naar een langere periode', pt: 2, gg: 'rekenwerk', opgave: 'Vul aan. Rond groeifactoren af op 4 decimalen en percentages op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Een wekelijkse groeifactor van $1{,}03$ komt overeen met een groeifactor per 4 weken van', ok: '1.1255', tol: 6e-05, hulp: 'Groeifactor op 4 decimalen, bv. 0,7351.', check: { waarde: '1.03^4' } },
        { type: 'getal', label: 'Een groei van 5 % per dag komt overeen met een groei per week van (in %)', ok: '40.71', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1.05^7-1)*100' } }
      ],
      tip: 'Langere periode: tot de macht. Een week is 7 dagen, dus $a_{1w}=a_{7d}=(a_{1d})^7$.',
      uitwerking: '$a_{4w}=(1{,}03)^4\\approx 1{,}1255$\n$a_{1d}=1{,}05$\n$a_{1w}=a_{7d}=(1{,}05)^7\\approx 1{,}4071\\;\\to\\;+40{,}71\\,\\%$' },
    { id: 'q2', onderwerp: 'Groeifactor naar een kortere periode', pt: 2, gg: 'rekenwerk', opgave: 'Vul aan. Rond percentages af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Een jaarlijkse afname van 10 % komt overeen met een maandelijkse afname van (in %)', ok: '0.87', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1-0.9^(1/12))*100' } },
        { type: 'getal', label: 'Een groei van 30 % per dag komt overeen met een groei per uur van (in %)', ok: '1.10', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(1.3^(1/24)-1)*100' } }
      ],
      uitwerking: '$a_{1j}=0{,}90$\n$a_{1m}=a_{\\frac{1}{12}j}=(0{,}90)^{\\frac{1}{12}}\\approx 0{,}9913\\;\\to\\;-0{,}87\\,\\%$\n$a_{1d}=1{,}30$\n$a_{1u}=a_{\\frac{1}{24}d}=(1{,}30)^{\\frac{1}{24}}\\approx 1{,}0110\\;\\to\\;+1{,}10\\,\\%$',
      les: 'Deel een percentage nooit gewoon door 12 of 24: reken altijd met de groeifactor.' },
    { id: 'q5', onderwerp: 'Groeipercentage zoeken', pt: 2, gg: 'rekenwerk', opgave: 'Het aantal volgers van een sportclub is op 5 jaar tijd verdrievoudigd, met elk jaar hetzelfde groeipercentage. Hoeveel procent groei is dat per jaar? Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Groei per jaar (in %):', ok: '24.57', tol: 0.006, hulp: 'Percentage op 2 decimalen, zonder het teken %.', check: { waarde: '(3^(1/5)-1)*100' } }
      ],
      tip: 'Stel de vergelijking $a^5=\\ldots$ op. De beginwaarde valt weg.',
      uitwerking: '$a^5=3$\n$\\iff a=\\sqrt[5]{3}\\approx 1{,}2457$\nOpl: een groei van 24,57 % per jaar.' },
    { id: 'q6', onderwerp: 'Exponentiële functie in GeoGebra', pt: 2, gg: 'grafisch', opgave: 'Een filmpje van een wedstrijd wordt steeds meer bekeken. Het aantal kijkers na $t$ dagen is $N(t)=50\\cdot(1{,}2)^t$. Gebruik GeoGebra.',
      velden: [
        { type: 'getal', label: 'Hoeveel kijkers waren er bij het begin?', ok: '50', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: 'Na hoeveel volledige dagen zijn er voor het eerst meer dan 500 kijkers?', ok: '13', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Teken ook de rechte $y=500$ en zoek het snijpunt. Daarna naar boven afronden.',
      uitwerking: '$N(0)=50$\nGeoGebra: snijpunt van $y=50\\cdot(1{,}2)^x$ en $y=500$: $x\\approx 12{,}63$\nOpl: na 13 dagen.' },
    { id: 'q8', onderwerp: 'Voorschrift uit een grafiek', pt: 3, opgave: 'De grafiek hoort bij $f(x)=b\\cdot a^x+c$. De stippellijn is de asymptoot. Bepaal $a$, $b$ en $c$ met de asymptoot, het snijpunt met de $y$-as en het punt $B(2\\,;\\,-7)$.',
      fig: { x: [-4, 3], y: [-8, 4], krommen: [{ f: '-(3^x)+2' }], stippel: [{ y: 2 }], punten: [{ x: 2, y: -7, t: 'B' }] },
      velden: [
        { type: 'getal', label: '$c=$', ok: '2' },
        { type: 'getal', label: '$b=$', ok: '-1' },
        { type: 'getal', label: '$a=$', ok: '3' }
      ],
      uitwerking: 'H.A. $y=2$, dus $c=2$\nVan de H.A. naar $S_y(0\\,;\\,1)$: $b=1-2=-1$\n$f(x)=-a^x+2$\n$B(2\\,;\\,-7)$: $-a^2+2=-7 \\iff a^2=9 \\iff a=3$ of $a=-3$ ($-3$ schrappen, want $a\\in\\text{IR}^+_0\\setminus\\{1\\}$)\nOpl: $f(x)=-3^x+2$',
      les: 'Ligt de grafiek onder de asymptoot, dan is $b$ negatief.' },
    { id: 'q11', onderwerp: 'Logaritmen berekenen', pt: 4, opgave: 'Bereken zonder GeoGebra.',
      velden: [
        { type: 'getal', label: '$\\log_5 \\dfrac{1}{25}=$', ok: '-2', check: { waarde: 'ln(1/25)/ln(5)' } },
        { type: 'getal', label: '$\\log 0{,}000001=$', ok: '-6' },
        { type: 'getal', label: '$\\log_2 \\sqrt[7]{32}=$', ok: '5/7', check: { waarde: 'ln(32)/7/ln(2)' } },
        { type: 'getal', label: '$\\log_{16} 2=$', ok: '1/4', check: { waarde: 'ln(2)/ln(16)' } }
      ],
      tip: 'Schrijf het getal als een macht van het grondtal. Het antwoord is de exponent.',
      uitwerking: '$\\log_5\\dfrac{1}{25}=\\log_5 5^{-2}=-2$\n$\\log 0{,}000001=\\log 10^{-6}=-6$\n$\\log_2\\sqrt[7]{32}=\\log_2 2^{\\frac{5}{7}}=\\dfrac{5}{7}$\n$16^x=2\\iff 2^{4x}=2^1\\iff x=\\dfrac{1}{4}$, dus $\\log_{16}2=\\dfrac{1}{4}$' }
  ]
});
