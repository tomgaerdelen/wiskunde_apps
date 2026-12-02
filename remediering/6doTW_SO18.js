REM_REGISTREER({
  klas: '6doTW', id: 'SO18', titel: 'SO 18 Rijen en limieten van rijen',
  leerstof: 'Rekenkundige en meetkundige rijen, recursieve rij met limiet, inductie, Newton-Raphson en de definitie van limiet.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'R.R. met een parameter', pt: 2, opgave: 'Bepaal $x$ zodat $x+1$, $2x+3$ en $4x+1$ (in deze volgorde) een rekenkundige rij vormen.',
      velden: [
        { type: 'getal', label: '$x=$', ok: '4', hulp: 'Typ een getal.' }
      ],
      tip: 'Bij een R.R. is $b=\\dfrac{a+c}{2}$.',
      uitwerking: '$2x+3=\\dfrac{(x+1)+(4x+1)}{2}$\n$\\iff 4x+6=5x+2$\n$\\iff x=4$ (de termen zijn 5, 11, 17)' },
    { id: 'q3', onderwerp: 'Aantal termen van een M.R.', pt: 2, opgave: 'Een meetkundige rij begint met $16,\\;24,\\;36,\\;\\ldots$ en de laatste term is $\\dfrac{729}{4}$. Hoeveel termen heeft de rij? Werk zonder kommagetallen.',
      velden: [
        { type: 'getal', label: '$q=$', ok: '3/2', hulp: 'Typ een breuk.' },
        { type: 'getal', label: '$n=$', ok: '7', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Schrijf het rechterlid als een macht van $q$.',
      uitwerking: 'M.R. $u_1=16$, $q=\\dfrac{24}{16}=\\dfrac{3}{2}$\n$16\\cdot\\left(\\dfrac{3}{2}\\right)^{n-1}=\\dfrac{729}{4}\\iff\\left(\\dfrac{3}{2}\\right)^{n-1}=\\dfrac{729}{64}=\\left(\\dfrac{3}{2}\\right)^6$\n$\\iff n-1=6\\iff n=7$' },
    { id: 'q4', onderwerp: 'Recursieve rij met limiet', pt: 2, opgave: 'In een koeltank zit 300 liter koelvloeistof. Elke dag verdwijnt 30 % en daarna voegt men 60 liter toe. Hoeveel liter zit er op lange termijn in de tank (net na het bijvullen)?',
      velden: [
        { type: 'mc', ok: 2, opties: ['$\\begin{cases}u_0=300\\\\u_n=0{,}3\\,u_{n-1}+60\\end{cases}$', '$\\begin{cases}u_0=60\\\\u_n=0{,}7\\,u_{n-1}+300\\end{cases}$', '$\\begin{cases}u_0=300\\\\u_n=0{,}7\\,u_{n-1}+60\\end{cases}$'], label: 'Recursief voorschrift:', waarom: ['Als 30 % verdwijnt, blijft er 70 % over.', 'De beginhoeveelheid is 300, elke dag komt er 60 bij.', ''] },
        { type: 'getal', label: '$L=$ (in liter)', ok: '200', hulp: 'Typ een getal.' }
      ],
      tip: 'Stel de limiet van de rij gelijk aan $L$ en vul in het recursief voorschrift in.',
      uitwerking: '$\\begin{cases}u_0=300\\\\u_n=0{,}7\\,u_{n-1}+60\\end{cases}$\nStel $L=\\displaystyle\\lim_{n\\to+\\infty}u_n=\\lim_{n\\to+\\infty}u_{n-1}$\n$L=0{,}7L+60\\iff 0{,}3L=60\\iff L=200$ liter' },
    { id: 'q6', onderwerp: 'Inductie', pt: 1, opgave: 'Je vertrekt van $u_k<u_{k+1}$ en je wil $u_{k+1}<u_{k+2}$ aantonen, met $u_{n+1}=\\dfrac{1}{4}u_n+6$. Welke bewerkingen doe je na elkaar op beide leden?',
      velden: [
        { type: 'mc', ok: 3, opties: ['eerst $+6$, dan $\\cdot\\dfrac{1}{4}$', 'eerst $\\cdot 4$, dan $-6$', 'eerst $-6$, dan $\\cdot 4$', 'eerst $\\cdot\\dfrac{1}{4}$, dan $+6$'], waarom: ['Volg de volgorde van het voorschrift: eerst vermenigvuldigen.', 'Zo ga je terug in plaats van vooruit.', 'Zo ga je terug in plaats van vooruit.', ''] }
      ],
      tip: 'Bouw het recursief voorschrift stap voor stap op.',
      uitwerking: '$u_k<u_{k+1}$\n$\\Rightarrow\\dfrac{1}{4}u_k<\\dfrac{1}{4}u_{k+1}$\n$\\Rightarrow\\dfrac{1}{4}u_k+6<\\dfrac{1}{4}u_{k+1}+6$\n$\\Rightarrow u_{k+1}<u_{k+2}$' },
    { id: 'q11', onderwerp: 'Newton-Raphson', pt: 2, gg: 'rekenwerk', opgave: 'Benader $\\sqrt{11}$ met Newton-Raphson: $f(x)=x^2-11$ en startwaarde $x_0=3$. Geef breuken.',
      velden: [
        { type: 'getal', label: '$x_1=$', ok: '10/3' },
        { type: 'getal', label: '$x_2=$', ok: '199/60' }
      ],
      tip: '$x_{n+1}=x_n-\\dfrac{f(x_n)}{f\'(x_n)}$',
      uitwerking: '$x_{n+1}=x_n-\\dfrac{x_n^2-11}{2x_n}$\n$x_1=3-\\dfrac{9-11}{6}=3+\\dfrac{1}{3}=\\dfrac{10}{3}$\n$x_2=\\dfrac{10}{3}-\\dfrac{\\frac{100}{9}-11}{\\frac{20}{3}}=\\dfrac{10}{3}-\\dfrac{1}{60}=\\dfrac{199}{60}$' }
  ]
});
