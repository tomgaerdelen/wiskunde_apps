REM_REGISTREER({
  klas: '5duHT', id: 'SO3', titel: 'SO 3 Onvolledige tweedegraadsvergelijkingen',
  leerstof: '3.1.3 en 3.1.4: de vier types onvolledige vergelijkingen ($ax^2=0$, $ax^2+c=0$, $ax^2+bx=0$ en $a(x-p)^2+k=0$), telkens met $V=\\{\\ldots\\}$ als antwoord.',
  vragen: [
    { id: 'q1', onderwerp: 'Type 1', pt: 1, opgave: 'Los op met de meest aangewezen methode: $-4x^2=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['0'], check: { vgl: '-4x^2=0' } }
      ],
      uitwerking: '$-4x^2=0$\n$x^2=0$\n$x=0$\n$V=\\{0\\}$' },
    { id: 'q11', onderwerp: 'Type 2 met een wortel', pt: 1, opgave: 'Los op met de meest aangewezen methode: $7x^2-21=0$.\nLaat wortels staan.',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['-sqrt(3)', 'sqrt(3)'], hulp: 'Typ de oplossingen tussen accolades, gescheiden door ; met de knop √( ) voor een wortel.', check: { vgl: '7x^2-21=0', bereik: [-10, 10] } }
      ],
      tip: 'Breng eerst het getal naar het rechterlid.',
      uitwerking: '$7x^2=21 \\iff x^2=3 \\iff x=\\sqrt{3}$ of $x=-\\sqrt{3}$\n$V=\\left\\{-\\sqrt{3}\\,;\\,\\sqrt{3}\\right\\}$' },
    { id: 'q3', onderwerp: 'Type 2 zonder oplossing', pt: 1, opgave: 'Los op met de meest aangewezen methode: $2x^2+18=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: [], check: { vgl: '2x^2+18=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$2x^2=-18$\n$x^2=-9$\nEen kwadraat kan niet negatief zijn: geen oplossingen.\n$V=\\varnothing$',
      les: 'Staat er een negatief getal rechts na $x^2=\\ldots$, dan zijn er geen oplossingen.' },
    { id: 'q5', onderwerp: 'Type 3 met negatieve $a$', pt: 1, opgave: 'Los op met de meest aangewezen methode: $-2x^2-7x=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['0', '-7/2'], check: { vgl: '-2x^2-7x=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$x(-2x-7)=0$\n$x=0$ of $-2x-7=0 \\iff -2x=7 \\iff x=-\\frac{7}{2}$\n$V=\\left\\{0\\,;\\,-\\frac{7}{2}\\right\\}$',
      les: 'Let op bij $-2x=7$: delen door $-2$ geeft $-\\frac{7}{2}$, niet $-\\frac{2}{7}$.' },
    { id: 'q8', onderwerp: 'Type 4', pt: 2, opgave: 'Los op met de meest aangewezen methode: $(x-4)^2-25=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['-1', '9'], check: { vgl: '(x-4)^2-25=0', bereik: [-20, 20] } }
      ],
      tip: 'Werk de haakjes **niet** uit. Breng $-25$ naar rechts en trek de wortel: $x-4=-5$ of $x-4=5$.',
      uitwerking: '$\\begin{array}{ccc} & (x-4)^2=25 & \\\\ \\swarrow & & \\searrow \\\\ x-4=-5 & \\text{of} & x-4=5 \\\\ x=-1 & \\text{of} & x=9 \\end{array}$\n$V=\\{-1\\,;\\,9\\}$' },
    { id: 'q9', onderwerp: 'Type 4 met negatieve $a$', pt: 2, opgave: 'Los op met de meest aangewezen methode: $-2(x+1)^2+32=0$',
      velden: [
        { type: 'verz', label: '$V=$', ok: ['-5', '3'], check: { vgl: '-2(x+1)^2+32=0', bereik: [-20, 20] } }
      ],
      uitwerking: '$-2(x+1)^2=-32$\n$(x+1)^2=16$\n$x+1=-4$ of $x+1=4$\n$x=-5$ of $x=3$\n$V=\\{-5\\,;\\,3\\}$',
      les: 'Een veelgemaakte fout: $x+1=0$ stellen alsof er een product staat.' }
  ]
});
