REM_REGISTREER({
  klas: '6doSW', id: 'SO5', titel: 'SO 5 Afgeleiden van exp en log',
  leerstof: '11.1: afgeleiden van $e^f$, $a^f$, $\\ln f$ en $\\log_a f$, in combinatie met product-, quotiënt- en kettingregel, en een raaklijn.',
  vragen: [
    { id: 'q1', onderwerp: 'Logaritme met grondtal', pt: 1, opgave: 'Bereken: $D\\log_3(2x^2+1)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '4x/((2x^2+1)ln(3))', check: { afgVan: 'log_3(2x^2+1)' } }
      ],
      tip: '$D\\log_a f=\\dfrac{Df}{f\\cdot\\ln a}$. Typ $\\ln 3$ als ln(3).',
      uitwerking: '$\\dfrac{4x}{(2x^2+1)\\ln 3}$' },
    { id: 'q3', onderwerp: 'Exponentiële functie met grondtal $a$', pt: 1, opgave: 'Bereken: $D\\,5^{2x-1}$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '2ln(5)5^(2x-1)', check: { afgVan: '5^(2x-1)' } }
      ],
      tip: '$D a^f=a^f\\cdot\\ln a\\cdot Df$.',
      uitwerking: '$5^{2x-1}\\cdot\\ln 5\\cdot 2=2\\ln 5\\cdot 5^{2x-1}$',
      les: 'Bij $a^f$ komt er altijd een factor $\\ln a$ bij; bij $e^f$ niet, want $\\ln e=1$.' },
    { id: 'q11', onderwerp: 'Productregel met ln', pt: 2, opgave: 'Bereken: $D\\big(x\\cdot\\ln(2x+5)\\big)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: 'ln(2x+5)+2x/(2x+5)', dom: [-2, 3], check: { afgVan: 'x*ln(2x+5)' } }
      ],
      uitwerking: '$1\\cdot\\ln(2x+5)+x\\cdot\\dfrac{2}{2x+5}=\\ln(2x+5)+\\dfrac{2x}{2x+5}$' },
    { id: 'q12', onderwerp: 'Quotiëntregel met een exp. functie', pt: 2, opgave: 'Bereken en vereenvoudig: $D\\left(\\dfrac{e^{2x}}{x+3}\\right)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: 'e^(2x)(2x+5)/(x+3)^2', dom: [-2.5, 2], check: { afgVan: 'e^(2x)/(x+3)' } }
      ],
      tip: 'Zet in de teller $e^{2x}$ voorop.',
      uitwerking: '$\\dfrac{2e^{2x}\\cdot(x+3)-e^{2x}\\cdot 1}{(x+3)^2}=\\dfrac{e^{2x}(2x+6-1)}{(x+3)^2}=\\dfrac{e^{2x}(2x+5)}{(x+3)^2}$' },
    { id: 'q7', onderwerp: 'Macht van een logaritme', pt: 2, opgave: 'Bereken: $D\\ln^3(x^2+1)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '6x*ln(x^2+1)^2/(x^2+1)', check: { afgVan: 'ln(x^2+1)^3' } }
      ],
      tip: '$\\ln^3(\\ldots)=\\big(\\ln(\\ldots)\\big)^3$: eerst de macht, dan de $\\ln$, dan wat binnen de $\\ln$ staat.',
      uitwerking: '$3\\ln^2(x^2+1)\\cdot\\dfrac{1}{x^2+1}\\cdot 2x=\\dfrac{6x\\ln^2(x^2+1)}{x^2+1}$' },
    { id: 'q13', onderwerp: 'Raaklijn', pt: 3, opgave: 'Stel de vergelijking op van de raaklijn aan de grafiek van $f(x)=\\ln(3x-5)$ in $x=2$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '3x-6', hulp: 'Typ een uitdrukking in x, bv. 5x - 8.' }
      ],
      uitwerking: '$f(2)=\\ln 1=0$\n$f\'(x)=\\dfrac{3}{3x-5}$, dus $f\'(2)=3$\n$y-0=3(x-2)\\iff y=3x-6$' }
  ]
});
