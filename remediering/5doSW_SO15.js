REM_REGISTREER({
  klas: '5doSW', id: 'SO15', titel: 'SO 15 Goniometrische vorm van complexe getallen',
  leerstof: 'Modulus en argument, goniometrische vorm, en producten, quotiënten en machten via de goniometrische vorm (zonder ICT, hoeken in graden).', sem: 2,
  vragen: [
    { id: 'q2', onderwerp: 'Modulus en argument', pt: 2, opgave: 'Gegeven: $z=3-3i$. Bepaal de modulus en het argument (tussen $-180^\\circ$ en $180^\\circ$).',
      velden: [
        { type: 'getal', label: '$r=$', ok: '3sqrt(2)', hulp: 'Typ een getal (exact). Een wortel typ je met de knop √( ).', check: { waarde: 'sqrt(18)' } },
        { type: 'getal', label: '$\\theta=\\;(^\\circ)$', ok: '-45', hulp: 'Typ een getal (in graden).' }
      ],
      uitwerking: '$r=\\sqrt{3^2+(-3)^2}=\\sqrt{18}=3\\sqrt{2}$\n$\\tan\\theta=\\dfrac{-3}{3}=-1$ en $z$ ligt in het vierde kwadrant: $\\theta=-45^\\circ$' },
    { id: 'q4', onderwerp: 'Van goniometrische vorm naar a + bi', pt: 1, opgave: 'Schrijf in de vorm $a+bi$: $z=4\\left(\\cos 150^\\circ+i\\sin 150^\\circ\\right)$',
      velden: [
        { type: 'getal', label: '$a=$', ok: '-2sqrt(3)', hulp: 'Typ een getal (exact). Een wortel typ je met de knop √( ).', check: { waarde: '4cos(5pi/6)' } },
        { type: 'getal', label: '$b=$', ok: '2', hulp: 'Typ een getal (exact). Een wortel typ je met de knop √( ).' }
      ],
      tip: '$150^\\circ$ is de supplementaire hoek van $30^\\circ$: zelfde sinus, tegengestelde cosinus.',
      uitwerking: '$z=4\\left(-\\dfrac{\\sqrt{3}}{2}+\\dfrac{1}{2}i\\right)=-2\\sqrt{3}+2i$' },
    { id: 'q6', onderwerp: 'Quotiënt', pt: 2, opgave: 'Gegeven: $z_1=10\\left(\\cos 100^\\circ+i\\sin 100^\\circ\\right)$ en $z_2=5\\left(\\cos 55^\\circ+i\\sin 55^\\circ\\right)$. Bereken $\\dfrac{z_1}{z_2}$.',
      velden: [
        { type: 'matrix', label: '', kol: 2, ok: ['2', '45'], kop: ['r', '\\theta\\,(^\\circ)'] },
        { type: 'getal', label: 'In de vorm $a+bi$: $a=$', ok: 'sqrt(2)', hulp: 'Exact.', check: { waarde: '2cos(pi/4)' } }
      ],
      uitwerking: '$\\dfrac{z_1}{z_2}=\\dfrac{10}{5}\\left(\\cos(100^\\circ-55^\\circ)+i\\sin(100^\\circ-55^\\circ)\\right)=2\\left(\\cos 45^\\circ+i\\sin 45^\\circ\\right)$\n$=2\\left(\\dfrac{\\sqrt{2}}{2}+\\dfrac{\\sqrt{2}}{2}i\\right)=\\sqrt{2}+\\sqrt{2}\\,i$',
      les: 'Bij een quotiënt trek je de argumenten af.' },
    { id: 'q7', onderwerp: 'Macht', pt: 2, opgave: 'Gegeven: $z=\\sqrt{2}\\left(\\cos 15^\\circ+i\\sin 15^\\circ\\right)$. Bereken $z^4$ in de vorm $a+bi$.',
      velden: [
        { type: 'getal', label: '$a=$', ok: '2', hulp: 'Typ een getal (exact). Een wortel typ je met de knop √( ).' },
        { type: 'getal', label: '$b=$', ok: '2sqrt(3)', hulp: 'Typ een getal (exact). Een wortel typ je met de knop √( ).', check: { waarde: '4sin(pi/3)' } }
      ],
      tip: 'Macht: $r^n$ en $n\\cdot\\theta$.',
      uitwerking: '$z^4=(\\sqrt{2})^4\\left(\\cos(4\\cdot 15^\\circ)+i\\sin(4\\cdot 15^\\circ)\\right)=4\\left(\\cos 60^\\circ+i\\sin 60^\\circ\\right)=2+2\\sqrt{3}\\,i$' },
    { id: 'q9', onderwerp: 'Combinatie', pt: 4, opgave: 'Bereken met goniometrische vormen: $\\dfrac{(\\sqrt{3}+i)^3}{(1-i)^2}$.',
      velden: [
        { type: 'matrix', label: '$\\sqrt{3}+i$:', kol: 2, ok: ['2', '30'], kop: ['r', '\\theta\\,(^\\circ)'] },
        { type: 'matrix', label: '$1-i$:', kol: 2, ok: ['sqrt(2)', '-45'], kop: ['r', '\\theta\\,(^\\circ)'], hulp: 'Een wortel typ je als sqrt( ) of √( ).' },
        { type: 'expr', label: 'Uitkomst in de vorm $a+bi$:', ok: '-4', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: 'Bereken $r$ en $\\theta$ in één keer: machten van de moduli, en bij de argumenten maal de exponent, met een min voor de noemer.',
      uitwerking: '$\\sqrt{3}+i=2\\left(\\cos 30^\\circ+i\\sin 30^\\circ\\right)$\n$1-i=\\sqrt{2}\\left(\\cos(-45^\\circ)+i\\sin(-45^\\circ)\\right)$\n$r=\\dfrac{2^3}{(\\sqrt{2})^2}=4$ en $\\theta=3\\cdot 30^\\circ-2\\cdot(-45^\\circ)=180^\\circ$\n$4\\left(\\cos 180^\\circ+i\\sin 180^\\circ\\right)=-4$' }
  ]
});
