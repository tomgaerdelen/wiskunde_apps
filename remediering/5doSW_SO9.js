REM_REGISTREER({
  klas: '5doSW', id: 'SO9', titel: 'SO 4 Herhaling goniometrie en radialen',
  leerstof: 'Goniometrische formules, verwante hoeken, bijzondere hoeken, graden en radialen en aflezen op de goniometrische cirkel.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Verwante hoeken', pt: 2, opgave: 'Vul aan.',
      velden: [
        { type: 'kies', label: '$\\cos(\\pi+\\alpha)=$', opties: ['sin α', '−sin α', 'cos α', '−cos α', 'tan α', '−tan α', 'cot α', '−cot α'], ok: '−cos α' },
        { type: 'kies', label: '$\\sin\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=$', opties: ['sin α', '−sin α', 'cos α', '−cos α', 'tan α', '−tan α', 'cot α', '−cot α'], ok: 'cos α' },
        { type: 'kies', label: '$\\tan(\\pi+\\alpha)=$', opties: ['sin α', '−sin α', 'cos α', '−cos α', 'tan α', '−tan α', 'cot α', '−cot α'], ok: 'tan α' }
      ],
      uitwerking: '$\\cos(\\pi+\\alpha)=-\\cos\\alpha$ (antisupplementaire hoeken)\n$\\sin\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=\\cos\\alpha$ (complementaire hoeken)\n$\\tan(\\pi+\\alpha)=\\tan\\alpha$' },
    { id: 'q3', onderwerp: 'Formules', pt: 2, opgave: 'Vul aan.',
      velden: [
        { type: 'kies', label: '$\\sin^2\\alpha+\\cos^2\\alpha=$', opties: ['0', '1', '2', 'tan²α'], ok: '1' },
        { type: 'kies', label: '$1+\\cot^2\\alpha=$', opties: ['1/cos²α', '1/sin²α', 'tan²α', '1'], ok: '1/sin²α' },
        { type: 'mc', ok: 1, opties: ['$\\dfrac{\\sin\\alpha}{\\cos\\alpha}$', '$\\dfrac{\\cos\\alpha}{\\sin\\alpha}$', '$\\dfrac{1}{\\cos\\alpha}$', '$\\dfrac{1}{\\sin\\alpha}$'], label: '$\\cot\\alpha=$', waarom: ['Dit is $\\tan\\alpha$.', '', '$\\cot\\alpha$ is het omgekeerde van $\\tan\\alpha$.', '$\\cot\\alpha$ is het omgekeerde van $\\tan\\alpha$.'] }
      ],
      tip: 'Deel de grondformule door $\\sin^2\\alpha$ om een formule met $\\cot\\alpha$ te vinden.',
      uitwerking: '$\\sin^2\\alpha+\\cos^2\\alpha=1$\n$1+\\cot^2\\alpha=\\dfrac{1}{\\sin^2\\alpha}$\n$\\cot\\alpha=\\dfrac{\\cos\\alpha}{\\sin\\alpha}$' },
    { id: 'q5', onderwerp: 'Bijzondere hoeken', pt: 2, opgave: 'Bereken exact.',
      velden: [
        { type: 'getal', label: '$\\tan\\dfrac{\\pi}{3}=$', ok: 'sqrt(3)', hulp: 'Exact: een wortel typ je met de knop √( ).', check: { waarde: 'tan(pi/3)' } },
        { type: 'getal', label: '$\\cos\\dfrac{\\pi}{6}=$', ok: 'sqrt(3)/2', hulp: 'Exact: een wortel typ je met de knop √( ).', check: { waarde: 'cos(pi/6)' } },
        { type: 'getal', label: '$\\tan\\dfrac{\\pi}{4}=$', ok: '1', check: { waarde: 'tan(pi/4)' } }
      ],
      tip: '$\\dfrac{\\pi}{6}$ rad is $30^\\circ$, $\\dfrac{\\pi}{4}$ rad is $45^\\circ$ en $\\dfrac{\\pi}{3}$ rad is $60^\\circ$.',
      uitwerking: '$\\tan\\dfrac{\\pi}{3}=\\dfrac{\\sin\\frac{\\pi}{3}}{\\cos\\frac{\\pi}{3}}=\\dfrac{\\frac{\\sqrt{3}}{2}}{\\frac{1}{2}}=\\sqrt{3}$\n$\\cos\\dfrac{\\pi}{6}=\\dfrac{\\sqrt{3}}{2}$\n$\\tan\\dfrac{\\pi}{4}=1$' },
    { id: 'q6', onderwerp: 'Graden en radialen', pt: 2, opgave: 'Zet om.',
      velden: [
        { type: 'getal', label: '$150^\\circ=\\ldots$ rad', ok: '5pi/6', hulp: 'Typ π met de knop π.', check: { waarde: '150*pi/180' } },
        { type: 'getal', label: '$\\dfrac{7\\pi}{4}$ rad $=\\ldots^\\circ$', ok: '315', hulp: 'Typ een getal (in graden).', check: { waarde: '7*180/4' } }
      ],
      tip: '$\\pi$ rad $=180^\\circ$. Van graden naar radialen: maal $\\dfrac{\\pi}{180}$ en vereenvoudigen.',
      uitwerking: '$150^\\circ=150\\cdot\\dfrac{\\pi}{180}=\\dfrac{5\\pi}{6}$\n$\\dfrac{7\\pi}{4}=\\dfrac{7\\cdot 180^\\circ}{4}=315^\\circ$' },
    { id: 'q8', onderwerp: 'Aflezen op de cirkel', pt: 2, opgave: 'Het punt $P$ is het beeldpunt van de hoek $\\alpha$ op de goniometrische cirkel. Lees af en bereken.',
      fig: { svg: '<svg viewBox="0 0 340 264" width="340" height="264" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13"><line x1="30" y1="132" x2="318" y2="132" stroke="#334155" stroke-width="1.3"/><line x1="170" y1="10" x2="170" y2="256" stroke="#334155" stroke-width="1.3"/><circle cx="170" cy="132" r="110" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><text x="322" y="136">x</text><text x="176" y="14">y</text><text x="284" y="148">1</text><text x="159" y="147">O</text><line x1="170" y1="132" x2="104.0" y2="44.0" stroke="#c2410c" stroke-width="2"/><line x1="104.0" y1="44.0" x2="104.0" y2="132" stroke="#64748b" stroke-dasharray="4 3"/><line x1="104.0" y1="44.0" x2="170" y2="44.0" stroke="#64748b" stroke-dasharray="4 3"/><path d="M195 132 A25 25 0 0 0 155 112" fill="none" stroke="#15803d" stroke-width="1.6"/><text x="188" y="106" fill="#15803d">α</text><text x="90.0" y="37.0" fill="#c2410c" text-anchor="end">P</text><text x="104.0" y="148" text-anchor="middle">−0,6</text><text x="176" y="48.0">0,8</text></svg>' },
      velden: [
        { type: 'getal', label: '$\\sin\\alpha=$', ok: '0.8' },
        { type: 'getal', label: '$\\cos\\alpha=$', ok: '-0.6' },
        { type: 'getal', label: '$\\tan\\alpha=$', ok: '-4/3', hulp: 'Een breuk typ je met /.' }
      ],
      tip: 'De $x$-coördinaat van $P$ is de cosinus, de $y$-coördinaat is de sinus.',
      uitwerking: '$P(\\cos\\alpha\\,;\\,\\sin\\alpha)$, dus $\\cos\\alpha=-0{,}6$ en $\\sin\\alpha=0{,}8$\n$\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}=\\dfrac{0{,}8}{-0{,}6}=-\\dfrac{4}{3}$',
      les: 'Let op het teken: $P$ ligt in het tweede kwadrant.' },
    { id: 'q9', onderwerp: 'Lijnstuk op de cirkel', pt: 1, opgave: 'In de figuur raakt de rechte door $A(1\\,;\\,0)$ aan de goniometrische cirkel. Waaraan is $|AQ|$ gelijk?',
      fig: { svg: '<svg viewBox="0 0 340 264" width="340" height="264" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13"><line x1="30" y1="132" x2="318" y2="132" stroke="#334155" stroke-width="1.3"/><line x1="170" y1="10" x2="170" y2="256" stroke="#334155" stroke-width="1.3"/><circle cx="170" cy="132" r="110" fill="none" stroke="#1e3a8a" stroke-width="1.8"/><text x="322" y="136">x</text><text x="176" y="14">y</text><text x="284" y="148">1</text><text x="159" y="147">O</text><line x1="280" y1="24" x2="280" y2="246" stroke="#64748b" stroke-width="1.2"/><line x1="170" y1="132" x2="280" y2="52.08032191941031" stroke="#c2410c" stroke-width="1.8"/><line x1="280" y1="132" x2="280" y2="52.08032191941031" stroke="#c2410c" stroke-width="3"/><path d="M200 132 A30 30 0 0 0 194 114" fill="none" stroke="#15803d" stroke-width="1.6"/><text x="206" y="124" fill="#15803d">α</text><text x="286" y="56.08032191941031">Q</text><text x="286" y="128">A</text></svg>' },
      velden: [
        { type: 'mc', ok: 3, opties: ['$\\sin\\alpha$', '$\\cos\\alpha$', '$\\dfrac{1}{\\cos\\alpha}$', '$\\tan\\alpha$', '$1$'], waarom: ['De sinus is de hoogte van het punt **op de cirkel**, niet van $Q$.', 'De cosinus lees je af op de $x$-as.', 'Dit is de lengte van $[OQ]$, de schuine zijde.', '', '$|OA|=1$, maar $|AQ|$ hangt af van de hoek.'] }
      ],
      tip: 'Gebruik de rechthoekige driehoek $OAQ$: overstaande zijde gedeeld door aanliggende zijde.',
      uitwerking: 'In de rechthoekige driehoek $OAQ$ is $|OA|=1$ (straal).\n$\\tan\\alpha=\\dfrac{|AQ|}{|OA|}=\\dfrac{|AQ|}{1}$\n$|AQ|=\\tan\\alpha$' }
  ]
});
