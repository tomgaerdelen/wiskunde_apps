REM_REGISTREER({
  klas: '6doTW', id: 'SO18', titel: 'SO 10 Rijen en limieten van rijen',
  leerstof: 'Meetkundige rij, aantal termen, limiet van een recursieve rij, inductie, Newton-Raphson en vanaf welk volgnummer (GeoGebra toegelaten).', sem: 2, minuten: 27,
  vragen: [
    { id: 'q1', onderwerp: 'Drie termen van een meetkundige rij', pt: 1,
      opgave: 'Bepaal $x$ zodat $x-2$, $x+1$ en $x+7$ (in die volgorde) drie opeenvolgende termen van een meetkundige rij zijn.',
      velden: [
        { type: 'getal', label: '$x=$', ok: '5', check: { waarde: '36-3*12+5' }, hulp: 'Typ een getal.' }
      ],
      tip: 'Bij een meetkundige rij geldt $b^2=a\\cdot c$.',
      uitwerking: '$(x+1)^2=(x-2)(x+7)$\n$\\iff x^2+2x+1=x^2+5x-14$\n$\\iff x=5$ (de rij is 3, 6, 12)' },
    { id: 'q2', onderwerp: 'Aantal termen', pt: 2,
      opgave: 'Hoeveel termen telt de meetkundige rij $128,\\ 96,\\ 72,\\ \\ldots,\\ \\dfrac{2187}{128}$? Werk zonder kommagetallen.',
      velden: [
        { type: 'getal', label: 'Aantal termen:', ok: '8', check: { waarde: '1+7' }, hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Bereken $q$, stel $u_n$ gelijk aan de laatste term en schrijf beide leden als een macht van $\\dfrac34$.',
      uitwerking: 'M.R. $u_1=128$, $q=\\dfrac34$\n$128\\cdot\\left(\\dfrac34\\right)^{n-1}=\\dfrac{2187}{128}\\iff\\left(\\dfrac34\\right)^{n-1}=\\dfrac{2187}{16384}=\\left(\\dfrac34\\right)^{7}$\n$\\iff n-1=7\\iff n=8$' },
    { id: 'q3', onderwerp: 'Limiet van een recursieve rij', pt: 1,
      opgave: 'Een zwembad verliest elke dag 30 % van het chloor. Daarna voegt men telkens 45 g toe: $u_{n+1}=0{,}7\\,u_n+45$. Welke hoeveelheid chloor nadert men op lange termijn?',
      velden: [
        { type: 'getal', label: '$L=$', ok: '150', check: { waarde: '45/0.3' }, hulp: 'Typ een getal (gram).' }
      ],
      tip: 'Stel $L=\\lim u_n=\\lim u_{n+1}$.',
      uitwerking: 'Stel $L=\\lim u_n=\\lim u_{n+1}$\n$L=0{,}7L+45\\iff 0{,}3L=45\\iff L=150$ g' },
    { id: 'q4', onderwerp: 'Volledige inductie', pt: 2,
      opgave: 'Gegeven: $\\begin{cases}u_1=15\\\\ u_{n+1}=\\dfrac15u_n+8\\end{cases}$. Je wil met inductie bewijzen dat de rij dalend is.',
      velden: [
        { type: 'getal', label: 'Stap $n=1$: $u_2=$', ok: '11', check: { waarde: '15/5+8' }, hulp: 'Typ een getal.' },
        { type: 'mc', label: 'Inductiestap: je stelt $u_{k+1}<u_k$. Welke bewerkingen leiden naar $u_{k+2}<u_{k+1}$?', ok: 1, opties: ['eerst 8 optellen, dan door 5 delen', 'eerst vermenigvuldigen met $\\dfrac15$, dan 8 optellen', 'eerst vermenigvuldigen met 5, dan 8 aftrekken'], waarom: ['Dan komt 8 ook onder de factor $\\dfrac15$.', '', 'Dat geeft niet het voorschrift van de rij.'] },
        { type: 'getal', label: 'De limiet van de rij (ze bestaat):', ok: '10', check: { waarde: '8/(4/5)' }, hulp: 'Typ een getal.' }
      ],
      tip: 'Pas in de inductiestap dezelfde bewerkingen toe als in het voorschrift. Voor de limiet: stel $L=\\dfrac15L+8$.',
      uitwerking: '$u_2=\\dfrac{15}{5}+8=11<u_1$\nInductiestap: $u_{k+1}<u_k$\n$\\Rightarrow\\dfrac15u_{k+1}+8<\\dfrac15u_k+8$\n$\\Rightarrow u_{k+2}<u_{k+1}$\nDe rij is dalend (en naar onder begrensd), dus convergent:\n$L=\\dfrac15L+8\\iff L=10$' },
    { id: 'q5', onderwerp: 'Newton-Raphson', pt: 2,
      opgave: 'Benader $\\sqrt{14}$ met de methode van Newton-Raphson. Neem $f(x)=x^2-14$ en $x_0=4$. Geef $x_1$ en $x_2$ exact.',
      velden: [
        { type: 'getal', label: '$x_1=$', ok: '15/4', check: { waarde: '4-2/8' }, hulp: 'Exact: een breuk met /.' },
        { type: 'getal', label: '$x_2=$', ok: '449/120', check: { waarde: '15/4-(1/16)/(15/2)' }, hulp: 'Exact: een breuk met /.' }
      ],
      tip: 'Schrijf de raaklijn in $(x_0, f(x_0))$ uit en snijd met $y=0$. Herhaal dat in $x_1$.',
      uitwerking: '$f\'(x)=2x$\n$t_1\\leftrightarrow y-2=8(x-4)$; $y=0$: $x_1=\\dfrac{15}{4}$\n$t_2\\leftrightarrow y-\\dfrac1{16}=\\dfrac{15}{2}\\left(x-\\dfrac{15}{4}\\right)$\n$y=0$: $x_2=\\dfrac{449}{120}$' },
    { id: 'q6', onderwerp: 'Vanaf welk volgnummer', pt: 1,
      opgave: 'De rij $u_n=\\dfrac{6n-1}{2n+3}$ ($n\\in\\mathbb{N}_0$) convergeert naar 3. Vanaf welk volgnummer is $|u_n-3|<\\dfrac15$?',
      velden: [
        { type: 'getal', label: 'Vanaf $n=$', ok: '24', check: { waarde: '23+1' }, hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Breng $u_n-3$ op één noemer en neem de absolute waarde.',
      uitwerking: '$\\left|\\dfrac{6n-1}{2n+3}-3\\right|=\\dfrac{10}{2n+3}<\\dfrac15$\n$\\iff 2n+3>50\\iff n>23{,}5$\nDus vanaf $n=24$.' }
  ]
});
