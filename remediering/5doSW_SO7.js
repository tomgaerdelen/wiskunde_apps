REM_REGISTREER({
  klas: '5doSW', id: 'SO7', titel: 'SO 7 Rekenregels logaritmen en exponentiële vergelijkingen',
  leerstof: 'Rekenregels van logaritmen, logaritmische functies en exponentiële vergelijkingen.', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Rekenregels (1)', pt: 2, opgave: 'Bereken. Gebruik telkens minstens 1 rekenregel.',
      velden: [
        { type: 'getal', label: '$\\log_3\\left(27^4\\right)=$', ok: '12', check: { waarde: 'log_3(27^4)' } },
        { type: 'getal', label: '$\\log 500-\\log 5=$', ok: '2', check: { waarde: 'log(500)-log(5)' } }
      ],
      tip: 'Macht: $\\log_a x^n=n\\cdot\\log_a x$. Verschil: $\\log_a x-\\log_a y=\\log_a\\dfrac{x}{y}$.',
      uitwerking: '$\\log_3\\left(27^4\\right)=4\\cdot\\log_3 27=4\\cdot 3=12$\n$\\log 500-\\log 5=\\log\\dfrac{500}{5}=\\log 100=2$' },
    { id: 'q3', onderwerp: 'Rekenregels (2)', pt: 2, opgave: 'Bereken zonder rekenmachine.',
      velden: [
        { type: 'getal', label: '$3\\cdot\\log_2 6-\\log_2 27=$', ok: '3', check: { waarde: '3log_2(6)-log_2(27)' } },
        { type: 'getal', label: '$2\\cdot\\log_3\\dfrac{9}{5}+2\\cdot\\log_3 5=$', ok: '4', check: { waarde: '2log_3(9/5)+2log_3(5)' } }
      ],
      tip: 'Breng eerst de getallen vooraan als exponent naar binnen.',
      uitwerking: '$3\\cdot\\log_2 6-\\log_2 27=\\log_2 6^3-\\log_2 27=\\log_2\\dfrac{216}{27}=\\log_2 8=3$\n$2\\cdot\\log_3\\dfrac{9}{5}+2\\cdot\\log_3 5=\\log_3\\left(\\dfrac{81}{25}\\cdot 25\\right)=\\log_3 81=4$' },
    { id: 'q5', onderwerp: 'In functie van log x en log y', pt: 2, opgave: 'Werk zo ver mogelijk uit: $\\log\\dfrac{\\sqrt{x}}{100\\,y^3}$. Vul de getallen in.',
      velden: [
        { type: 'matrix', label: '', kol: 3, ok: ['1/2', '-3', '-2'], kop: ['\\cdot\\log x', '\\cdot\\log y', '\\text{los getal}'], hulp: 'Vul in elk vakje het getal in (met teken). Een breuk typ je met /.' }
      ],
      tip: 'Zet na het splitsen van de breuk **haakjes** rond de noemer. Vergeet niet dat $\\log 100$ een getal is.',
      uitwerking: '$\\log\\dfrac{\\sqrt{x}}{100y^3}=\\log x^{\\frac{1}{2}}-\\left(\\log 100+\\log y^3\\right)=\\dfrac{1}{2}\\log x-2-3\\log y$',
      les: 'Het minteken geldt voor alles wat in de noemer staat.' },
    { id: 'q6', onderwerp: 'Als één logaritme', pt: 2, opgave: 'Schrijf met behulp van 1 logaritme (zo kort mogelijk).',
      velden: [
        { type: 'mc', ok: 1, opties: ['$\\log_5\\dfrac{6x}{y^2}$', '$\\log_5\\dfrac{3x^2}{\\sqrt{y}}$', '$\\log_5\\dfrac{x^2}{3\\sqrt{y}}$', '$\\log_5\\left(3x^2-\\sqrt{y}\\right)$'], label: '$2\\log_5 x-\\dfrac{1}{2}\\log_5 y+\\log_5 3=$', waarom: ['Een getal vooraan wordt een **exponent**, geen factor.', '', 'De term $+\\log_5 3$ is een optelling: 3 komt in de teller.', 'Een verschil van logaritmen geeft een quotiënt, geen verschil.'] },
        { type: 'expr', label: '$1+\\log x-2\\log y=\\log(\\ldots)$. Wat staat er tussen de haakjes?', ok: '10x/y^2', vars: ['x', 'y'], dom: [1, 4], hulp: 'Typ een uitdrukking in x en y, bv. 3x^3/y.' }
      ],
      tip: 'Schrijf ook het losse getal als logaritme: $1=\\log 10$.',
      uitwerking: '$2\\log_5 x-\\dfrac{1}{2}\\log_5 y+\\log_5 3=\\log_5 x^2-\\log_5\\sqrt{y}+\\log_5 3=\\log_5\\dfrac{3x^2}{\\sqrt{y}}$\n$1+\\log x-2\\log y=\\log 10+\\log x-\\log y^2=\\log\\dfrac{10x}{y^2}$' },
    { id: 'q9', onderwerp: 'Voorschrift $\\log_a(x-b)+c$ uit een grafiek', pt: 3, opgave: 'De grafiek hoort bij $f(x)=\\log_a(x-b)+c$. De stippellijn is de asymptoot. Gebruik de punten $A(0,2)$ en $B(3,3)$.',
      fig: { x: [-2, 7], y: [-2, 5], krommen: [{ f: 'ln(x+1)/ln(4)+2' }], stippel: [{ x: -1 }], punten: [{ x: 0, y: 2, t: 'A' }, { x: 3, y: 3, t: 'B' }] },
      velden: [
        { type: 'getal', label: '$b=$', ok: '-1' },
        { type: 'getal', label: '$c=$', ok: '2' },
        { type: 'getal', label: '$a=$', ok: '4' }
      ],
      tip: 'De verticale asymptoot geeft $b$. Kies daarna eerst het punt waarvoor je $\\log_a 1$ krijgt.',
      uitwerking: 'V.A. $x=-1$, dus $b=-1$: $f(x)=\\log_a(x+1)+c$\n$A(0,2)$: $\\log_a 1+c=2 \\iff c=2$, dus $f(x)=\\log_a(x+1)+2$\n$B(3,3)$: $\\log_a 4+2=3 \\iff \\log_a 4=1 \\iff a=4$\nOpl: $f(x)=\\log_4(x+1)+2$' },
    { id: 'q10', onderwerp: 'Exponentiële vergelijkingen', pt: 3, opgave: 'Los op. Gebruik alleen een logaritme als het echt nodig is (en laat het antwoord dan exact staan).',
      velden: [
        { type: 'getal', label: '$9^{x+1}=27^{x-1}\\iff x=$', ok: '5', check: { waarde: '5' } },
        { type: 'getal', label: '$2^{x-4}=\\dfrac{1}{32}\\iff x=$', ok: '-1' },
        { type: 'getal', label: '$5^{2x}=3\\iff x=$', ok: 'log_5(3)/2', hulp: 'Exact: een logaritme met grondtal 7 typ je als log_7( ). Delen met /.', symbolen: ['log_', '/', '( )'] }
      ],
      tip: 'Kan je links en rechts een macht van hetzelfde getal schrijven? Dan heb je geen logaritme nodig.',
      uitwerking: '$9^{x+1}=27^{x-1}\\iff 3^{2x+2}=3^{3x-3}\\iff 2x+2=3x-3\\iff x=5$\n$2^{x-4}=2^{-5}\\iff x-4=-5\\iff x=-1$\n$5^{2x}=3\\iff 2x=\\log_5 3\\iff x=\\dfrac{1}{2}\\log_5 3$' }
  ]
});
