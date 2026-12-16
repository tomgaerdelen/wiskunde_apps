REM_REGISTREER({
  klas: '5doSW', id: 'SO15', titel: 'SO 10 Goniometrische vorm van complexe getallen',
  leerstof: 'Goniometrische vorm, rekenen via de goniometrische vorm en terug naar a + bi (zonder ICT).', sem: 2, minuten: 25,
  vragen: [
    { id: 'q1', onderwerp: 'Modulus en argument', pt: 4, opgave: 'Bepaal de modulus en het argument (tussen $-180^\\circ$ en $180^\\circ$).',
      velden: [
        { type: 'matrix', label: '$z=-2-2\\sqrt{3}\\,i$', kol: 2, ok: ['4', '-120'], kop: ['r', '\\theta\\ (\\text{in graden})'] },
        { type: 'matrix', label: '$w=6i$', kol: 2, ok: ['6', '90'], kop: ['r', '\\theta\\ (\\text{in graden})'] }
      ],
      tip: '$r=\\sqrt{a^2+b^2}$. Schets het punt om te weten in welk kwadrant het ligt.',
      uitwerking: '$z$: $r=\\sqrt{4+12}=4$, $\\tan\\theta=\\sqrt{3}$ in het derde kwadrant: $\\theta=-120^\\circ$, dus $z=4(\\cos(-120^\\circ)+i\\sin(-120^\\circ))$\n$w$: $r=6$, het punt ligt op de positieve imaginaire as: $\\theta=90^\\circ$' },
    { id: 'q2', onderwerp: 'Rekenen via de goniometrische vorm', pt: 4, opgave: 'Gegeven: $z_1=-1+\\sqrt{3}\\,i$ en $z_2=1+i$.',
      velden: [
        { type: 'matrix', label: '$z_1$', kol: 2, ok: ['2', '120'], kop: ['r', '\\theta\\ (\\text{in graden})'] },
        { type: 'matrix', label: '$z_2$', kol: 2, ok: ['sqrt(2)', '45'], kop: ['r', '\\theta\\ (\\text{in graden})'], hulp: 'Een wortel typ je als sqrt( ).' },
        { type: 'expr', label: 'Bereken uitsluitend via de goniometrische vorm $z_1^{2}\\cdot z_2^{4}$ en geef het in de vorm $a+bi$.', ok: '8+8*sqrt(3)*i', var: 'i', dom: [-3, 3], hulp: 'Typ bv. 2 + 5√(3)i.', symbolen: ['i', '√( )'] }
      ],
      tip: 'Bij een macht: $r^n$ en $n\\theta$. Bij een product: moduli vermenigvuldigen en argumenten optellen.',
      uitwerking: '$z_1=2(\\cos 120^\\circ+i\\sin 120^\\circ)$ en $z_2=\\sqrt{2}(\\cos 45^\\circ+i\\sin 45^\\circ)$\n$z_1^2\\cdot z_2^4=2^2\\cdot(\\sqrt{2})^4\\,(\\cos(2\\cdot 120^\\circ+4\\cdot 45^\\circ)+i\\sin(\\ldots))$\n$=16(\\cos 420^\\circ+i\\sin 420^\\circ)$\n$=16(\\cos 60^\\circ+i\\sin 60^\\circ)$\n$=8+8\\sqrt{3}\\,i$' },
    { id: 'q3', onderwerp: 'Terug naar a + bi', pt: 3, opgave: 'Bereken en schrijf in de vorm $a+bi$.\n• $p=z\\cdot w$ met $z=2(\\cos 75^\\circ+i\\sin 75^\\circ)$\nen $w=3(\\cos 15^\\circ+i\\sin 15^\\circ)$\n• $q=\\left(1-\\sqrt{3}\\,i\\right)^5$ (via de goniometrische vorm)',
      velden: [
        { type: 'expr', label: '$p=$', ok: '6i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '√( )'] },
        { type: 'expr', label: '$q=$', ok: '16+16*sqrt(3)*i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '√( )'] }
      ],
      tip: 'Product: argumenten optellen. Voor de macht: schrijf $1-\\sqrt{3}\\,i$ eerst in goniometrische vorm.',
      uitwerking: '• $2\\cdot 3\\,(\\cos 90^\\circ+i\\sin 90^\\circ)=6i$\n• $1-\\sqrt{3}\\,i=2(\\cos(-60^\\circ)+i\\sin(-60^\\circ))$\n$\\left(1-\\sqrt{3}\\,i\\right)^5=2^5(\\cos(-300^\\circ)+i\\sin(-300^\\circ))$\n$=32(\\cos 60^\\circ+i\\sin 60^\\circ)=16+16\\sqrt{3}\\,i$' }
  ]
});
