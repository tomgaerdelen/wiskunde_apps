REM_REGISTREER({
  klas: '5doSW', id: 'SO9', titel: 'SO 4 Herhaling goniometrie en radialen',
  leerstof: 'Verwante hoeken, exacte waarden, graden en radialen en aflezen in de goniometrische cirkel (zonder ICT).', sem: 2, minuten: 20,
  vragen: [
    { id: 'q1', onderwerp: 'Formules en waarden', pt: 4, opgave: 'Vul aan of bereken (exacte waarden).',
      velden: [
        { type: 'getal', label: '$\\sin 150^\\circ=$', ok: '1/2', hulp: 'Exact: breuken met /, wortels met de knop √( ).' },
        { type: 'getal', label: '$\\tan\\dfrac{3\\pi}{4}=$', ok: '-1' },
        { type: 'getal', label: '$\\cos 135^\\circ=$', ok: '-sqrt(2)/2', hulp: 'Exact: breuken met /, wortels met de knop √( ).' },
        { type: 'mc', ok: 1, label: '$\\cos\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=$', opties: ['$\\cos\\alpha$', '$\\sin\\alpha$', '$-\\sin\\alpha$', '$-\\cos\\alpha$'], waarom: ['Bij complementaire hoeken wisselen sinus en cosinus.', '', 'Het teken blijft positief: neem een scherpe hoek als proef.', 'Bij complementaire hoeken wisselen sinus en cosinus, zonder minteken.'] },
        { type: 'mc', ok: 3, label: '$\\sin(2\\pi-\\alpha)=$', opties: ['$\\sin\\alpha$', '$\\cos\\alpha$', '$-\\cos\\alpha$', '$-\\sin\\alpha$'], waarom: ['$2\\pi-\\alpha$ is het spiegelbeeld om de $x$-as: de sinus verandert van teken.', 'Sinus wordt hier geen cosinus.', 'Sinus wordt hier geen cosinus.', ''] },
        { type: 'mc', ok: 0, label: '$1+\\cot^2\\alpha=$', opties: ['$\\dfrac{1}{\\sin^2\\alpha}$', '$\\dfrac{1}{\\cos^2\\alpha}$', '$\\dfrac{1}{\\tan^2\\alpha}$', '$1$'], waarom: ['', 'Dat is $1+\\tan^2\\alpha$.', 'Dat is $\\cot^2\\alpha$ zonder de 1.', 'Dat is $\\sin^2\\alpha+\\cos^2\\alpha$.'] }
      ],
      tip: 'Teken de goniometrische cirkel en zet er de hoek in. Welke verwante hoek herken je?',
      uitwerking: '• $\\sin 150^\\circ=\\sin(180^\\circ-30^\\circ)=\\sin 30^\\circ=\\dfrac{1}{2}$\n• $\\tan\\dfrac{3\\pi}{4}=\\tan\\left(\\pi-\\dfrac{\\pi}{4}\\right)=-\\tan\\dfrac{\\pi}{4}=-1$\n• $\\cos 135^\\circ=-\\cos 45^\\circ=-\\dfrac{\\sqrt{2}}{2}$\n• $\\cos\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=\\sin\\alpha$\n• $\\sin(2\\pi-\\alpha)=-\\sin\\alpha$\n• $1+\\cot^2\\alpha=\\dfrac{1}{\\sin^2\\alpha}$' },
    { id: 'q2', onderwerp: 'Graden en radialen', pt: 3, opgave: 'Zet om (exacte waarden).',
      velden: [
        { type: 'getal', label: '$300^\\circ$ in radialen:', ok: '5pi/3', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] },
        { type: 'getal', label: '$\\dfrac{7\\pi}{12}$ in graden:', ok: '105', hulp: 'Typ het aantal graden.' },
        { type: 'getal', label: '$40^\\circ$ in radialen:', ok: '2pi/9', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] }
      ],
      tip: '$\\pi\\text{ rad}=180^\\circ$, dus $1^\\circ=\\dfrac{\\pi}{180}$ rad.',
      uitwerking: '• $300^\\circ=300\\cdot\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{3}$\n• $\\dfrac{7\\pi}{12}=\\dfrac{7\\cdot 180^\\circ}{12}=105^\\circ$\n• $40^\\circ=40\\cdot\\dfrac{\\pi}{180}=\\dfrac{2\\pi}{9}$' },
    { id: 'q3', onderwerp: 'De goniometrische cirkel', pt: 3, opgave: 'Het punt $P(-0{,}8\\,;\\,0{,}6)$ ligt op de goniometrische cirkel en hoort bij de hoek $\\alpha$.',
      fig: { svg: '<svg viewBox="0 0 300 300" width="300" height="300" style="max-width:100%;height:auto"><line x1="15" y1="150" x2="290" y2="150" stroke="#334155" stroke-width="1.2"/><line x1="150" y1="290" x2="150" y2="10" stroke="#334155" stroke-width="1.2"/><circle cx="150" cy="150" r="110" fill="none" stroke="#1e3a8a" stroke-width="2"/><line x1="150" y1="150" x2="62" y2="84" stroke="#c2410c" stroke-width="2.4"/><path d="M178 150 A28 28 0 0 0 127.6 133.2" fill="none" stroke="#c2410c" stroke-width="1.6"/><circle cx="62" cy="84" r="4" fill="#c2410c"/><text x="42" y="78" font-size="15" fill="#c2410c">P</text><text x="170" y="124" font-size="15" fill="#c2410c">α</text><text x="264" y="167" font-size="13" fill="#334155">1</text><text x="156" y="36" font-size="13" fill="#334155">1</text><text x="284" y="142" font-size="13" fill="#334155">x</text><text x="158" y="16" font-size="13" fill="#334155">y</text></svg>' },
      velden: [
        { type: 'getal', label: '$\\cos\\alpha=$', ok: '-0.8', hulp: 'Typ een getal of een breuk.' },
        { type: 'getal', label: '$\\tan\\alpha=$', ok: '-3/4', hulp: 'Exact: een breuk typ je met /.' },
        { type: 'mc', ok: 2, label: 'Welke uitspraak over $\\beta=\\pi-\\alpha$ is juist?', opties: ['$\\cos\\beta=-0{,}8$ en $\\sin\\beta=0{,}6$', '$\\cos\\beta=0{,}8$ en $\\sin\\beta=-0{,}6$', '$\\cos\\beta=0{,}8$ en $\\sin\\beta=0{,}6$', '$\\cos\\beta=0{,}6$ en $\\sin\\beta=-0{,}8$'], waarom: ['Dat zijn de waarden van $\\alpha$ zelf.', 'Zo zou het zijn voor $\\pi+\\alpha$.', '', 'Bij supplementaire hoeken wisselen sinus en cosinus niet.'] }
      ],
      tip: 'De coördinaten van P zijn $(\\cos\\alpha\\,;\\,\\sin\\alpha)$. Supplementaire hoeken: spiegelbeeld om de $y$-as.',
      uitwerking: '$\\cos\\alpha=-0{,}8$ en $\\sin\\alpha=0{,}6$\n$\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}=\\dfrac{0{,}6}{-0{,}8}=-\\dfrac{3}{4}$\n$\\cos(\\pi-\\alpha)=-\\cos\\alpha=0{,}8$ en $\\sin(\\pi-\\alpha)=\\sin\\alpha=0{,}6$' }
  ]
});
