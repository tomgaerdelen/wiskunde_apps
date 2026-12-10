REM_REGISTREER({
  klas: '5doSW', id: 'SO8', titel: 'SO 3 Rijen',
  leerstof: 'Rekenkundige en meetkundige rijen: herkennen, voorschriften, sommen, somteken, vraagstukken en een lening met annuïteiten.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Rij herkennen (1)', pt: 2, opgave: 'Gegeven is de rij $48,\\;12,\\;3,\\;\\dfrac{3}{4},\\;\\ldots$',
      velden: [
        { type: 'kies', label: 'Soort rij:', opties: ['R.R.', 'M.R.', 'geen van beide'], ok: 'M.R.' },
        { type: 'getal', label: '$q=$', ok: '1/4', hulp: 'Een breuk typ je met /.' },
        { type: 'expr', label: 'Expliciet voorschrift: $u_n=$', ok: '48*(1/4)^(n-1)', var: 'n', dom: [1, 6], hulp: 'Typ een uitdrukking in n. Je hoeft niet te vereenvoudigen.' }
      ],
      uitwerking: 'M.R. ($u_1=48$, $q=\\dfrac{12}{48}=\\dfrac{1}{4}$)\n$u_n=u_1\\cdot q^{n-1}=48\\cdot\\left(\\dfrac{1}{4}\\right)^{n-1}$',
      les: 'De exponent bij een meetkundige rij is $n-1$, niet $n$.' },
    { id: 'q3', onderwerp: 'Rij herkennen (2)', pt: 2, opgave: 'Gegeven is de rij $4,\\;7,\\;12,\\;19,\\;28,\\;\\ldots$',
      velden: [
        { type: 'kies', label: 'Soort rij:', opties: ['R.R.', 'M.R.', 'geen van beide'], ok: 'geen van beide' },
        { type: 'expr', label: 'Expliciet voorschrift: $u_n=$', ok: 'n^2+3', var: 'n', dom: [1, 9], hulp: 'Typ een uitdrukking in n.' }
      ],
      tip: 'Vergelijk elke term met een kwadraat: $1,\\,4,\\,9,\\,16,\\,\\ldots$',
      uitwerking: 'Verschillen: $3,\\,5,\\,7,\\,9$ (niet gelijk). Quotiënten: niet gelijk. Dus geen van beide.\n$4=1^2+3,\\;7=2^2+3,\\;12=3^2+3,\\;19=4^2+3$\n$u_n=n^2+3$' },
    { id: 'q4', onderwerp: 'Vraagstuk met een R.R.', pt: 2, opgave: 'Een loopster volgt een trainingsschema. In week 1 loopt ze 12 km, en elke week loopt ze 2 km meer dan de week ervoor.',
      velden: [
        { type: 'getal', label: 'Hoeveel km loopt ze in week 10?', ok: '30' },
        { type: 'getal', label: 'Hoeveel km loopt ze in de eerste 10 weken samen?', ok: '210' }
      ],
      tip: '$S_n=\\dfrac{n\\cdot(u_1+u_n)}{2}$',
      uitwerking: 'R.R. $u_1=12$, $v=2$\n$u_{10}=u_1+9\\cdot v=12+9\\cdot 2=30$ km\n$S_{10}=\\dfrac{10\\cdot(u_1+u_{10})}{2}=\\dfrac{10\\cdot(12+30)}{2}=210$ km' },
    { id: 'q6', onderwerp: 'Vraagstuk met een M.R.', pt: 3, gg: 'rekenwerk', opgave: 'Een slinger legt bij de eerste zwaai 80 cm af. Elke volgende zwaai is 10 % korter. Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Afstand bij de 15de zwaai (in cm): $u_{15}\\approx$', ok: '18.30', tol: 0.011, hulp: 'Typ een getal met 2 decimalen.', check: { waarde: '80*0.9^14' } },
        { type: 'getal', label: 'Totale afstand na 15 zwaaien (in cm): $S_{15}\\approx$', ok: '635.29', tol: 0.011, hulp: 'Typ een getal met 2 decimalen.', check: { waarde: '80*(1-0.9^15)/(1-0.9)' } },
        { type: 'getal', label: 'De slinger blijft eindeloos zwaaien. Totale afstand (in cm): $\\displaystyle\\lim_{n\\to+\\infty}S_n=$', ok: '800', check: { waarde: '80/(1-0.9)' } }
      ],
      uitwerking: 'M.R. $u_1=80$, $q=0{,}9$\n$u_{15}=u_1\\cdot q^{14}=80\\cdot(0{,}9)^{14}\\approx 18{,}30$ cm\n$S_{15}=u_1\\cdot\\dfrac{1-q^{15}}{1-q}=80\\cdot\\dfrac{1-(0{,}9)^{15}}{1-0{,}9}\\approx 635{,}29$ cm\nOp de duur: $\\displaystyle\\lim_{n\\to+\\infty}S_n=\\lim_{n\\to+\\infty}80\\cdot\\dfrac{1-(0{,}9)^n}{1-0{,}9}=80\\cdot\\dfrac{1}{1-0{,}9}=800$ cm (want $(0{,}9)^n\\to 0$)' },
    { id: 'q8', onderwerp: 'Somteken', pt: 2, opgave: 'Bereken. Schrijf eerst enkele termen uit.',
      velden: [
        { type: 'getal', label: '$\\displaystyle\\sum_{i=1}^{20}(2i+1)=$', ok: '440' },
        { type: 'getal', label: '$\\displaystyle\\sum_{k=2}^{6}2^k=$', ok: '124' }
      ],
      tip: 'Let op het aantal termen: van $k=2$ tot en met $k=6$ zijn er 5 termen.',
      uitwerking: '$\\displaystyle\\sum_{i=1}^{20}(2i+1)=3+5+7+\\ldots+41$: R.R. $u_1=3$, $v=2$, $n=20$\n$S_{20}=\\dfrac{20\\cdot(3+41)}{2}=440$\n$\\displaystyle\\sum_{k=2}^{6}2^k=2^2+2^3+\\ldots+2^6$: M.R. $u_1=4$, $q=2$, $n=5$\n$S_5=4\\cdot\\dfrac{1-2^5}{1-2}=124$' },
    { id: 'q10', onderwerp: 'Lening', pt: 3, gg: 'rekenwerk', opgave: 'Je leent 12 000 euro voor een tweedehandscamper. De jaarlijkse rentevoet is 4 %. Je betaalt 3 jaar lang elke maand hetzelfde bedrag $a$ terug.\nGegeven: $A_n=a\\cdot\\dfrac{(1+i)^n-1}{i}$ en $A_n=A_0\\cdot(1+i)^n$. Rond tussenuitkomsten niet af.',
      velden: [
        { type: 'getal', label: 'Maandelijkse rentevoet (op 6 decimalen): $i\\approx$', ok: '0.003274', tol: 1.1e-06, hulp: 'Typ een getal met 6 decimalen.', check: { waarde: '1.04^(1/12)-1' } },
        { type: 'getal', label: 'Maandelijks bedrag (op 0,01 euro): $a\\approx$', ok: '353.91', tol: 0.06, hulp: 'Typ een bedrag met 2 decimalen.' }
      ],
      tip: 'Deel de jaarrente niet door 12. Werk met de groeifactor: $1+i=(1{,}04)^{\\frac{1}{12}}$.',
      uitwerking: 'Geg: $A_0=12\\,000$, $i=(1{,}04)^{\\frac{1}{12}}-1\\approx 0{,}003274$, $n=3\\cdot 12=36$\nGevr: $a$\nOpl: $a=A_n\\cdot\\dfrac{i}{(1+i)^n-1}$ met $A_n=A_0\\cdot(1+i)^n$\n$a=12\\,000\\cdot(1+i)^{36}\\cdot\\dfrac{i}{(1+i)^{36}-1}\\approx 353{,}91$ euro per maand\nIn totaal betaal je $36\\cdot a\\approx 12\\,740{,}62$ euro.' }
  ]
});
