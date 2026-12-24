REM_REGISTREER({
  klas: '5doSW', id: 'SO4', titel: 'SO 4 Rationale functies',
  leerstof: 'H3: domein en nulwaarden, de functies $\\frac{a}{x^n}$, een mengvraagstuk, homografische functies (voorschrift opstellen), transformaties en grafieken koppelen.',
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Domein en nulwaarden', pt: 3, opgave: 'Bepaal het domein en de nulwaarden van $f(x)=\\dfrac{x^3-7x+6}{x+4}$.',
      velden: [
        { type: 'interval', label: '$\\text{dom } f=$', ok: 'IR\\{-4}', toon: '$\\text{IR}\\setminus\\{-4\\}$' },
        { type: 'verz', label: 'Nulwaarden:', ok: ['1', '2', '-3'], check: { vgl: 'x^3-7x+6=0', bereik: [-10, 10] } }
      ],
      uitwerking: '$\\text{dom } f=\\text{IR}\\setminus\\{-4\\}$\nTeller: $1-7+6=0$, Horner met 1: $(x-1)(x^2+x-6)=(x-1)(x+3)(x-2)$\nNulwaarden: $1$, $-3$ en $2$' },
    { id: 'q3', onderwerp: 'De functies $\\frac{a}{x^n}$', pt: 2, opgave: 'Bekijk $f(x)=\\dfrac{2}{x^n}$. Is $n$ even (E) of oneven (O) als …',
      velden: [
        { type: 'kies', label: '… $f(-2)=-f(2)$?', opties: ['E', 'O'], ok: 'O' },
        { type: 'kies', label: '… de grafiek volledig boven de $x$-as ligt?', opties: ['E', 'O'], ok: 'E' },
        { type: 'kies', label: '… de grafiek symmetrisch is t.o.v. de oorsprong?', opties: ['E', 'O'], ok: 'O' },
        { type: 'kies', label: '… $\\displaystyle\\lim_{x\\underset{<}{\\to} 0} f(x)=+\\infty$?', opties: ['E', 'O'], ok: 'E' }
      ],
      tip: 'Teken voor jezelf $\\frac{2}{x^2}$ (n even) en $\\frac{2}{x^3}$ (n oneven).',
      uitwerking: 'n even: $x^n>0$ voor $x\\neq 0$, dus $f(x)>0$ overal: grafiek boven de $x$-as, symmetrisch t.o.v. de $y$-as, links en rechts van 0 naar $+\\infty$.\nn oneven: $f(-x)=-f(x)$: symmetrisch t.o.v. de oorsprong, links van 0 naar $-\\infty$.' },
    { id: 'q11', onderwerp: 'Mengvraagstuk', pt: 3, opgave: 'Je hebt 8 kg van een notenmengeling met 30 % amandelen. Hoeveel kg van een mengeling met 60 % amandelen moet je toevoegen om een mengeling met 40 % amandelen te krijgen?',
      velden: [
        { type: 'getal', label: 'Aantal kg:', ok: '4', check: { waarde: '(0.4*8-0.3*8)/(0.6-0.4)' } }
      ],
      tip: 'Hoeveel kg amandelen zit er in totaal in? Deel door de totale massa.',
      uitwerking: 'Stel $x$ = het aantal kg dat je toevoegt.\n$\\dfrac{0{,}3\\cdot 8+0{,}6x}{8+x}=0{,}4$\n$2{,}4+0{,}6x=3{,}2+0{,}4x \\iff 0{,}2x=0{,}8 \\iff x=4$\nOpl: 4 kg.' },
    { id: 'q5', onderwerp: 'Homografische functie opstellen', pt: 3, opgave: 'Een homografische functie heeft de asymptoten $x=2$ en $y=-3$ en de nulwaarde 1. Geef het voorschrift.',
      velden: [
        { type: 'expr', label: '$f(x)=$', ok: '(-3x+3)/(x-2)' }
      ],
      tip: 'Kies $c=1$: $f(x)=\\dfrac{ax+b}{x+d}$. De V.A. geeft $d$, de H.A. geeft $a$ en de nulwaarde geeft $b$.',
      uitwerking: 'Kies $c=1$: $f(x)=\\dfrac{ax+b}{x+d}$\nV.A. $x=2$: $d=-2$\nH.A. $y=-3$: $a=-3$, dus $f(x)=\\dfrac{-3x+b}{x-2}$\nNulwaarde 1: $-3\\cdot 1+b=0\\iff b=3$\n$f(x)=\\dfrac{-3x+3}{x-2}$' },
    { id: 'q9', onderwerp: 'Transformaties', pt: 2, opgave: 'Hoe ontstaat de grafiek van $g(x)=\\dfrac{3}{(x-1)^2}+4$ uit die van $f(x)=\\dfrac{1}{x^2}$?',
      velden: [
        { type: 'mc', ok: 2, opties: ['verticale uitrekking met factor $\\frac{1}{3}$ en verschuiving volgens $\\vec{v}(1\\,;\\,4)$', 'verticale uitrekking met factor 3 en verschuiving volgens $\\vec{v}(-1\\,;\\,4)$', 'verticale uitrekking met factor 3 en verschuiving volgens $\\vec{v}(1\\,;\\,4)$', 'horizontale uitrekking met factor 3 en verschuiving volgens $\\vec{v}(1\\,;\\,4)$'], waarom: ['De teller 3 vermenigvuldigt alle functiewaarden met 3: factor 3.', '$(x-1)^2$ betekent 1 naar **rechts**.', '', 'Een factor vóór de functie is een **verticale** uitrekking.'] }
      ],
      uitwerking: '$3\\cdot\\dfrac{1}{x^2}$: verticale uitrekking met factor 3.\n$(x-1)^2$ en $+4$: verschuiving volgens $\\vec{v}(1\\,;\\,4)$.' },
    { id: 'q10', onderwerp: 'Grafiek en voorschrift koppelen', pt: 1, opgave: 'Welk voorschrift hoort bij deze grafiek?',
      fig: { x: [-4, 6], y: [-4, 4], krommen: [{ f: '(x-1)/((x+1)(x-3))' }], stippel: [{ x: -1 }, { x: 3 }] },
      velden: [
        { type: 'mc', ok: 0, opties: ['$f(x)=\\dfrac{x-1}{(x+1)(x-3)}$', '$f(x)=\\dfrac{x+1}{(x-1)(x-3)}$', '$f(x)=\\dfrac{(x-1)^2}{(x+1)(x-3)}$', '$f(x)=\\dfrac{x+3}{(x+1)(x-3)}$'], waarom: ['', 'Dan lagen de V.A. bij $x=1$ en $x=3$ en de nulwaarde bij $-1$.', 'Dan was de H.A. $y=1$ en raakte de grafiek de $x$-as in $x=1$.', 'Dan was de nulwaarde $-3$.'] }
      ],
      tip: 'Zoek de V.A. (stippellijnen), de nulwaarde en de H.A. op de grafiek.',
      uitwerking: 'V.A.: $x=-1$ en $x=3$ → noemer $(x+1)(x-3)$.\nNulwaarde: $x=1$ (de grafiek gaat door de $x$-as) → teller $x-1$.\nH.A. $y=0$: graad teller < graad noemer ✓' }
  ]
});
