REM_REGISTREER({
  klas: '6doTW', id: 'SO5', titel: 'SO 5 Cyclometrische functies',
  leerstof: 'Cyclometrische functies: domein, raaklijn, limieten (met l\'Hôpital) en extrema.',
  vragen: [
    { id: 'q2', onderwerp: 'Domein', pt: 3, opgave: 'Bepaal het domein van $f(x)=\\text{Bgsin}\\left(\\dfrac{x+1}{x}\\right)$.',
      velden: [
        { type: 'interval', label: '$\\text{dom } f=$', ok: ']-inf,-1/2]', toon: '$\\left]-\\infty,\\,-\\frac{1}{2}\\right]$' }
      ],
      tip: 'Los de twee ongelijkheden $\\frac{x+1}{x}\\leq 1$ en $\\frac{x+1}{x}\\geq -1$ apart op (alles naar links, gelijke noemer, tekentabel) en neem de doorsnede.',
      uitwerking: '$\\dfrac{x+1}{x}\\leq 1 \\iff \\dfrac{1}{x}\\leq 0 \\iff x<0$\n$\\dfrac{x+1}{x}\\geq -1 \\iff \\dfrac{2x+1}{x}\\geq 0 \\iff x\\leq -\\frac{1}{2}$ of $x>0$\nDoorsnede: $\\text{dom } f=\\left]-\\infty,\\,-\\frac{1}{2}\\right]$' },
    { id: 'q6', onderwerp: 'Raaklijn', pt: 3, opgave: 'Stel de vergelijking op van de raaklijn aan de grafiek van $f(x)=\\text{Bgtan}(2x)+x$ in $x=\\frac{1}{2}$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '2x+pi/4-1/2' }
      ],
      uitwerking: '$f\\left(\\frac{1}{2}\\right)=\\text{Bgtan}\\,1+\\frac{1}{2}=\\frac{\\pi}{4}+\\frac{1}{2}$\n$f\'(x)=\\dfrac{2}{1+4x^2}+1$, $f\'\\left(\\frac{1}{2}\\right)=1+1=2$\n$y-\\frac{\\pi}{4}-\\frac{1}{2}=2\\left(x-\\frac{1}{2}\\right) \\iff y=2x+\\frac{\\pi}{4}-\\frac{1}{2}$' },
    { id: 'q11', onderwerp: 'Limiet met l’Hôpital (1)', pt: 3, opgave: 'Bereken: $\\displaystyle\\lim_{x\\to 0}\\dfrac{2x-\\text{Bgtan}\\,2x}{x^3}$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '8/3', check: { lim: { f: '(2x-bgtan(2x))/x^3', a: 0.001 } } }
      ],
      tip: 'Zet de teller na het afleiden op één breuk.',
      uitwerking: '$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to 0}\\dfrac{2-\\frac{2}{1+4x^2}}{3x^2}=\\lim_{x\\to 0}\\dfrac{\\frac{8x^2}{1+4x^2}}{3x^2}=\\lim_{x\\to 0}\\dfrac{8}{3(1+4x^2)}=\\dfrac{8}{3}$' },
    { id: 'q12', onderwerp: 'Limiet met l’Hôpital (2)', pt: 2, opgave: 'Bereken: $\\displaystyle\\lim_{x\\to+\\infty}3x\\left(\\pi-2\\,\\text{Bgtan}\\,x\\right)$',
      velden: [
        { type: 'getal', label: 'Limiet $=$', ok: '6', check: { lim: { f: '3x*(pi-2*bgtan(x))', a: 'inf' } } }
      ],
      uitwerking: '$\\infty\\cdot 0$: $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{\\pi-2\\,\\text{Bgtan}\\,x}{\\frac{1}{3x}}$\n$\\dfrac{0}{0}$, H: $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{\\frac{-2}{1+x^2}}{-\\frac{1}{3x^2}}=\\lim_{x\\to+\\infty}\\dfrac{6x^2}{1+x^2}=6$' },
    { id: 'q13', onderwerp: 'Extrema', pt: 3, opgave: 'Gegeven: $f(x)=5\\,\\text{Bgtan}\\,x-x$.',
      velden: [
        { type: 'verz', label: '$x$-waarden van de extrema:', ok: ['-2', '2'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (bv. {0, 7}).', check: { vgl: '5/(1+x^2)-1=0', bereik: [-10, 10] } },
        { type: 'getal', label: 'Relatief maximum (exact): $y=$', ok: '5bgtan(2)-2', hulp: 'Exact. Typ Bgtan als bgtan( ).', check: { waarde: '5*bgtan(2)-2' } }
      ],
      uitwerking: '$f\'(x)=\\dfrac{5}{1+x^2}-1=\\dfrac{4-x^2}{1+x^2}$\n$\\begin{array}{c|ccccc} x &  & -2 &  & 2 &  \\\\[2pt] \\hline f^{\\prime}(x) & - & 0 & + & 0 & - \\end{array}$\nRelatief minimum in $x=-2$, relatief maximum in $x=2$: $f(2)=5\\,\\text{Bgtan}\\,2-2$' }
  ]
});
