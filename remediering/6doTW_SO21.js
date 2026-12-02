REM_REGISTREER({
  klas: '6doTW', id: 'SO21', titel: 'SO 21 Differentiaalvergelijkingen',
  leerstof: 'Scheiden van veranderlijken, een lineaire DV, Bernoulli en een toepassing.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q11', onderwerp: 'Scheiden van veranderlijken', pt: 3, opgave: 'Los op: $y\'=3x^2y$ met $y(0)=2$.',
      velden: [
        { type: 'expr', label: '$y=$', ok: '2e^(x^3)', dom: [-1.2, 1.2] }
      ],
      tip: 'Breng alles met $y$ naar links en alles met $x$ naar rechts.',
      uitwerking: '$\\dfrac{\\mathrm{d}y}{y}=3x^2\\,\\mathrm{d}x$ ($y\\neq 0$)\n$\\ln|y|=x^3+c$, dus $y=k\\,e^{x^3}$\n$y(0)=2\\iff k=2$: $y=2e^{x^3}$' },
    { id: 'q12', onderwerp: 'Lineaire DV', pt: 3, opgave: 'Los op voor $x>0$: $y\'+\\dfrac{y}{x}=8x^2$ met $y(1)=5$.',
      velden: [
        { type: 'expr', label: '$y=$', ok: '2x^3+3/x', dom: [0.4, 3] }
      ],
      tip: 'Zoek eerst de integratiefactor.',
      uitwerking: 'Integratiefactor: $p=e^{\\int\\frac{1}{x}\\,\\mathrm{d}x}=e^{\\ln x}=x$\n$(x\\,y)\'=8x^3\\iff x\\,y=2x^4+c\\iff y=2x^3+\\dfrac{c}{x}$\n$y(1)=5\\iff 2+c=5\\iff c=3$: $y=2x^3+\\dfrac{3}{x}$' },
    { id: 'q7', onderwerp: 'Bernoulli: substitutie', pt: 1, opgave: 'Gegeven: $y\'+y=e^x\\,y^2$ ($y\\neq 0$). Je deelt door $y^2$ en stelt $W=\\dfrac{1}{y}$. Welke vergelijking krijg je?',
      velden: [
        { type: 'mc', ok: 1, opties: ['$-W\'-W=e^x$', '$W\'-W=-e^x$', '$W\'+W=e^x$', '$W\'-W=e^x$'], waarom: ['De term $\\dfrac{1}{y}$ wordt $+W$.', '', '$W\'=-\\dfrac{y\'}{y^2}$, dus $\\dfrac{y\'}{y^2}=-W\'$.', 'Ook het rechterlid verandert van teken.'] }
      ],
      tip: 'Bereken eerst $W\'$.',
      uitwerking: '$\\dfrac{y\'}{y^2}+\\dfrac{1}{y}=e^x$\n$W=\\dfrac{1}{y}$, $W\'=-\\dfrac{y\'}{y^2}$\n$-W\'+W=e^x\\iff W\'-W=-e^x$' },
    { id: 'q9', onderwerp: 'Bernoulli: oplossen', pt: 2, opgave: 'Gegeven: $y\'+y=y^3$ ($y\\neq 0$). Met $W=\\dfrac{1}{y^2}$ krijg je $W\'-2W=-2$. Bepaal $W$ als $W(0)=3$.',
      velden: [
        { type: 'expr', label: '$W=$', ok: '1+2e^(2x)', dom: [-1, 1] }
      ],
      tip: 'De integratiefactor is hier $e^{-2x}$.',
      uitwerking: '$p=e^{-2x}$\n$\\left(W\\cdot e^{-2x}\\right)\'=-2e^{-2x}\\iff W\\cdot e^{-2x}=e^{-2x}+c\\iff W=1+c\\,e^{2x}$\n$W(0)=3\\iff c=2$: $W=1+2e^{2x}$, dus $y=\\pm\\dfrac{1}{\\sqrt{1+2e^{2x}}}$' },
    { id: 'q10', onderwerp: 'Afkoelingswet', pt: 3, opgave: 'Een werkstuk van 80 °C koelt af in een atelier van 20 °C volgens $\\dfrac{\\mathrm{d}T}{\\mathrm{d}t}=-0{,}1\\,(T-20)$ ($t$ in minuten).',
      velden: [
        { type: 'expr', label: '$T(t)=$', ok: '20+60e^(-0.1t)', var: 't', dom: [0, 20], hulp: 'Typ een uitdrukking in t, met e^( ).' },
        { type: 'getal', label: 'Na hoeveel minuten is het 50 °C? Geef het exact: $t=$', ok: '10ln(2)', hulp: 'Exact, met ln( ).' }
      ],
      tip: '$T-20$ gedraagt zich als een gewone exponentiële functie.',
      uitwerking: '$\\dfrac{\\mathrm{d}(T-20)}{\\mathrm{d}t}=-0{,}1(T-20)\\iff T-20=b\\,e^{-0{,}1t}$\n$T(0)=80\\iff b=60$: $T(t)=20+60e^{-0{,}1t}$\n$T(t)=50\\iff e^{-0{,}1t}=\\dfrac{1}{2}\\iff t=\\dfrac{\\ln\\frac{1}{2}}{-0{,}1}=10\\ln 2\\approx 6{,}93$ minuten' }
  ]
});
