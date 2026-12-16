REM_REGISTREER({
  klas: '6doTW', id: 'SO21', titel: 'SO 13 Differentiaalvergelijkingen',
  leerstof: 'Scheiden van veranderlijken, de vergelijking van Bernoulli en een lineaire differentiaalvergelijking met integratiefactor (zonder ICT). Controleer je oplossing.', sem: 2, minuten: 28,
  vragen: [
    { id: 'q1', onderwerp: 'Scheiden van veranderlijken', pt: 3,
      opgave: 'Los op: $y\'=6x^2\\,e^{-y}$ met $y(1)=0$.',
      velden: [
        { type: 'mc', label: 'Na scheiden en integreren krijg je', ok: 0, opties: ['$e^{y}=2x^3+c$', '$e^{-y}=2x^3+c$', '$e^{y}=6x^3+c$'], waarom: ['', 'Breng $e^{-y}$ naar het linkerlid: daar staat $e^{y}\\,\\mathrm{d}y$.', 'Integreer $6x^2$ opnieuw.'] },
        { type: 'expr', label: '$y=$', ok: 'ln(2x^3-1)', dom: [1, 3], hulp: 'Typ een uitdrukking in x, met ln( ).' }
      ],
      tip: 'Zet alles met $y$ links en alles met $x$ rechts: $e^y\\,\\mathrm{d}y=6x^2\\,\\mathrm{d}x$. Bepaal daarna $c$ met de beginvoorwaarde.',
      uitwerking: '$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=6x^2e^{-y}\\iff\\displaystyle\\int e^{y}\\,\\mathrm{d}y=\\int 6x^2\\,\\mathrm{d}x$\n$\\iff e^y=2x^3+c$\n$y(1)=0\\iff 1=2+c\\iff c=-1$\n$y=\\ln(2x^3-1)$' },
    { id: 'q2', onderwerp: 'Vergelijking van Bernoulli', pt: 4,
      opgave: 'Gegeven: $y\'-\\dfrac{y}{x}=-x^2y^2$ (met $x>0$) en $y(1)=2$.',
      velden: [
        { type: 'mc', label: 'Stel $W=\\dfrac1y$. De DV in $W$ is', ok: 2, opties: ['$W\'-\\dfrac{W}{x}=x^2$', '$W\'+\\dfrac{W}{x}=-x^2$', '$W\'+\\dfrac{W}{x}=x^2$'], waarom: ['De afgeleide $W\'=-\\dfrac{y\'}{y^2}$ geeft een minteken: kijk het teken van elke term na.', 'Controleer het teken van het rechterlid.', ''] },
        { type: 'expr', label: 'De integratiefactor $p=$', ok: 'x', dom: [1, 3], hulp: 'Typ een uitdrukking in x.' },
        { type: 'expr', label: 'De particuliere oplossing $y=$', ok: '4x/(x^4+1)', dom: [0.5, 3], hulp: 'Typ een uitdrukking in x.' },
        { type: 'mc', label: 'Is er ook een singuliere oplossing van de DV?', ok: 0, opties: ['Ja, $y=0$ (maar die voldoet niet aan $y(1)=2$).', 'Nee, want je mag niet door 0 delen.'], waarom: ['', 'Vul $y=0$ in de oorspronkelijke DV in.'] }
      ],
      tip: 'Deel door $y^2$, stel $W=\\dfrac1y$ (dus $W\'=-\\dfrac{y\'}{y^2}$). De integratiefactor is $e^{\\int P(x)\\,\\mathrm{d}x}$.',
      uitwerking: 'Delen door $y^2$: $\\dfrac{y\'}{y^2}-\\dfrac{1}{xy}=-x^2\\iff -W\'-\\dfrac{W}{x}=-x^2\\iff W\'+\\dfrac{W}{x}=x^2$\n$p=e^{\\int\\frac1x\\mathrm{d}x}=x$, dus $(xW)\'=x^3$\n$xW=\\dfrac{x^4}{4}+c\\iff W=\\dfrac{x^3}{4}+\\dfrac{c}{x}$\n$y(1)=2\\iff W(1)=\\dfrac12\\iff c=\\dfrac14$\n$W=\\dfrac{x^4+1}{4x}$, dus $y=\\dfrac{4x}{x^4+1}$\nControle: vul $y$ en $y\'$ in de DV in.\n$y=0$ is een singuliere oplossing.',
      les: 'Kijk bij delen door $y^2$ altijd apart of $y=0$ een oplossing is.' },
    { id: 'q3', onderwerp: 'Lineaire differentiaalvergelijking', pt: 3,
      opgave: 'Los op: $y\'+2xy=4x$ met $y(0)=5$.',
      velden: [
        { type: 'expr', label: 'De integratiefactor $p=$', ok: 'e^(x^2)', dom: [-1.5, 1.5], hulp: 'Typ een uitdrukking in x, met e^( ).' },
        { type: 'expr', label: '$y=$', ok: '2+3e^(-x^2)', dom: [-1.5, 1.5], hulp: 'Typ een uitdrukking in x, met e^( ).' }
      ],
      tip: 'Integratiefactor $p=e^{\\int 2x\\,\\mathrm{d}x}$. Daarna is het linkerlid de afgeleide van $p\\cdot y$.',
      uitwerking: '$p=e^{x^2}$\n$\\left(e^{x^2}y\\right)\'=4x\\,e^{x^2}\\iff e^{x^2}y=2e^{x^2}+c\\iff y=2+c\\,e^{-x^2}$\n$y(0)=5\\iff 2+c=5\\iff c=3$\n$y=2+3e^{-x^2}$' }
  ]
});
