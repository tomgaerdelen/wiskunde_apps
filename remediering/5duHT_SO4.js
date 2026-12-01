REM_REGISTREER({
  klas: '5duHT', id: 'SO4', titel: 'SO 4 Tweedegraadsvergelijkingen oplossen',
  leerstof: '3.1.3 t.e.m. 3.1.5: onvolledige en volledige tweedegraadsvergelijkingen door elkaar, telkens met de meest aangewezen methode (discriminant enkel bij een volledige vergelijking).',
  vragen: [
    { id: 'q11', onderwerp: 'Volledig, $D>0$', pt: 3, opgave: 'Los op met de meest aangewezen methode: $2x^2-7x-4=0$',
      velden: [
        { type: 'getal', label: '$D=$', ok: '81', check: { waarde: '49+32' } },
        { type: 'verz', label: '$V=$', ok: ['-1/2', '4'], pt: 2, check: { vgl: '2x^2-7x-4=0', bereik: [-10, 10] } }
      ],
      tip: 'Zet $b$ tussen haakjes: $(-7)^2$.',
      uitwerking: '$\\boxed{a=2,\\; b=-7,\\; c=-4}$\n$D=(-7)^2-4\\cdot 2\\cdot(-4)=49+32=81$\n$x=\\dfrac{7+9}{4}=4$ of $x=\\dfrac{7-9}{4}=-\\dfrac{1}{2}$\n$V=\\left\\{-\\dfrac{1}{2}\\,;\\,4\\right\\}$' },
    { id: 'q6', onderwerp: 'Volledig, dubbele oplossing', pt: 2, opgave: 'Los op met de meest aangewezen methode: $4x^2-12x+9=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['3/2'], check: { vgl: '4x^2-12x+9=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$D=(-12)^2-4\\cdot 4\\cdot 9=144-144=0$\n$x=\\dfrac{-(-12)}{2\\cdot 4}=\\dfrac{12}{8}=\\dfrac{3}{2}$\n$V=\\left\\{\\frac{3}{2}\\right\\}$' },
    { id: 'q8', onderwerp: 'Onvolledig (type 2)', pt: 1, opgave: 'Los op met de meest aangewezen methode: $2x^2-50=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['-5', '5'], check: { vgl: '2x^2-50=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$2x^2=50$\n$x^2=25$\n$x=\\pm 5$\n$V=\\{-5\\,;\\,5\\}$' },
    { id: 'q4', onderwerp: 'Volledig, $D<0$', pt: 2, opgave: 'Los op met de meest aangewezen methode: $3x^2-x+2=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: [], check: { vgl: '3x^2-x+2=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$D=(-1)^2-4\\cdot 3\\cdot 2=1-24=-23<0$\nGeen oplossingen: $V=\\varnothing$' },
    { id: 'q12', onderwerp: 'Onvolledig (type 3)', pt: 1, opgave: 'Los op met de meest aangewezen methode: $6x^2+9x=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['-3/2', '0'], check: { vgl: '6x^2+9x=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$3x(2x+3)=0 \\iff x=0$ of $2x+3=0 \\iff x=0$ of $x=-\\dfrac{3}{2}$\n$V=\\left\\{-\\dfrac{3}{2}\\,;\\,0\\right\\}$' },
    { id: 'q13', onderwerp: 'Onvolledig (type 4)', pt: 2, opgave: 'Los op met de meest aangewezen methode: $-2(x-5)^2+32=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['1', '9'], check: { vgl: '-2(x-5)^2+32=0', bereik: [-20, 20] } }
      ],
      tip: 'Werk de haakjes niet uit: zonder eerst het kwadraat af.',
      uitwerking: '$-2(x-5)^2=-32 \\iff (x-5)^2=16$\n$x-5=4$ of $x-5=-4 \\iff x=9$ of $x=1$\n$V=\\{1\\,;\\,9\\}$' }
  ]
});
