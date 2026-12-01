REM_REGISTREER({
  klas: '6doSW', id: 'SO2', titel: 'SO 2 Afgeleide functie',
  leerstof: '9.2: product- en quotiëntregel, raaklijn, tekenverloop van $f\'$ en het verband tussen de grafieken van $f$ en $f\'$.',
  vragen: [
    { id: 'q3', onderwerp: 'Productregel', pt: 2, opgave: 'Bereken en werk volledig uit: $D\\big[(2x-1)(x^2+3)\\big]$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '6x^2-2x+6', check: { afgVan: '(2x-1)(x^2+3)' } }
      ],
      uitwerking: '$D(f\\cdot g)=g\\cdot Df+f\\cdot Dg$\n$=(x^2+3)\\cdot 2+(2x-1)\\cdot 2x$\n$=2x^2+6+4x^2-2x=6x^2-2x+6$' },
    { id: 'q4', onderwerp: 'Quotiëntregel', pt: 3, opgave: 'Bereken: $D\\left(\\dfrac{3x+1}{x-2}\\right)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '-7/(x-2)^2', dom: [2.5, 6], check: { afgVan: '(3x+1)/(x-2)' } }
      ],
      tip: '$D\\left(\\dfrac{f}{g}\\right)=\\dfrac{g\\cdot Df-f\\cdot Dg}{g^2}$. Werk enkel de teller uit.',
      uitwerking: '$\\dfrac{(x-2)\\cdot 3-(3x+1)\\cdot 1}{(x-2)^2}=\\dfrac{3x-6-3x-1}{(x-2)^2}=\\dfrac{-7}{(x-2)^2}$' },
    { id: 'q11', onderwerp: 'Raaklijn', pt: 3, opgave: 'Stel de vergelijking op van de raaklijn aan de grafiek van $f(x)=2x^3-x^2-4$ in $x=1$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '4x-7', hulp: 'Typ een uitdrukking in x, bv. 5x - 8.' }
      ],
      uitwerking: '$f(1)=2-1-4=-3$\n$f\'(x)=6x^2-2x$, dus $f\'(1)=6-2=4$\n$y-(-3)=4(x-1)\\iff y=4x-7$' },
    { id: 'q7', onderwerp: 'Tekenverloop van $f\'$ uit de grafiek van $f$', pt: 2, opgave: 'Hieronder zie je de grafiek van $f$. Stel de tekentabel van $f\'$ op.',
      fig: { x: [-3, 6], y: [-10, 4], sy: 2, ly: 2, krommen: [{ f: 'x^3/3-x^2-3x' }] },
      velden: [
        { type: 'teken', x: ['-1', '3'], rij: 'f\'(x)', ok: '+0-0+', check: { tekenVan: 'x^2-2x-3' } }
      ],
      tip: 'Waar $f$ stijgt, is $f\'>0$. Waar $f$ daalt, is $f\'<0$. In een top is $f\'=0$.',
      uitwerking: '$f$ stijgt tot $x=-1$ (max), daalt tot $x=3$ (min), stijgt daarna.\n$\\begin{array}{c|ccccc} x &  & -1 &  & 3 &  \\\\[2pt] \\hline f^{\\prime}(x) & + & 0 & - & 0 & + \\end{array}$' },
    { id: 'q8', onderwerp: 'Van $f\'$ naar $f$', pt: 2, opgave: 'Hieronder zie je de grafiek van de **afgeleide** $f\'$ (niet van $f$!).',
      fig: { x: [-4, 3], y: [-4, 4], ynaam: 'f\'', krommen: [{ f: '-(x-1)(x+2)' }] },
      velden: [
        { type: 'getal', label: '$f$ heeft een relatief maximum in $x=$', ok: '1' },
        { type: 'getal', label: '$f$ heeft een relatief minimum in $x=$', ok: '-2' }
      ],
      uitwerking: '$f\'$: $-$ voor $-2$, $+$ tussen $-2$ en $1$, $-$ na $1$.\n$f$ daalt, stijgt, daalt: MIN in $x=-2$ en MAX in $x=1$.',
      les: 'Kijk bij een grafiek van $f\'$ naar het **teken** (boven of onder de $x$-as), niet naar stijgen en dalen.' }
  ]
});
