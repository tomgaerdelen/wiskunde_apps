REM_REGISTREER({
  klas: '5doSW', id: 'SO10', titel: 'SO 5 Goniometrische functies en vergelijkingen',
  leerstof: 'Periode en amplitude, standaardvorm, voorschrift uit een grafiek, goniometrische vergelijkingen en een sinusmodel (zonder laptop).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Periode en amplitude', pt: 2, opgave: 'Bepaal de periode en de amplitude.',
      velden: [
        { type: 'matrix', label: '$f(x)=4\\sin\\left(\\dfrac{\\pi}{4}(x-1)\\right)+2$', kol: 2, ok: ['8', '4'], kop: ['\\text{periode}', '\\text{amplitude}'], hulp: 'Typ π als pi (bv. 7pi/2).' },
        { type: 'matrix', label: '$g(x)=\\dfrac{3}{4}\\sin\\left(\\dfrac{2}{5}(x+2)\\right)-1$', kol: 2, ok: ['5pi', '3/4'], kop: ['\\text{periode}', '\\text{amplitude}'], hulp: 'Typ π als pi (bv. 7pi/2).' }
      ],
      tip: '$p=\\dfrac{2\\pi}{b}$. Delen door een breuk is vermenigvuldigen met het omgekeerde.',
      uitwerking: '$f$: $p=\\dfrac{2\\pi}{\\frac{\\pi}{4}}=8$, amplitude 4\n$g$: $p=\\dfrac{2\\pi}{\\frac{2}{5}}=5\\pi$, amplitude $\\dfrac{3}{4}$' },
    { id: 'q2', onderwerp: 'Standaardvorm', pt: 4, opgave: 'Gegeven: $f(x)=-\\dfrac{1}{2}\\sin\\left(3x-\\dfrac{\\pi}{4}\\right)+2$. Schrijf $f$ in de standaardvorm $a\\sin\\left(b(x-c)\\right)+d$ met $a>0$ en $b>0$. Neem voor $c$ de waarde die je krijgt met $-\\sin\\alpha=\\sin(\\alpha+\\pi)$.',
      velden: [
        { type: 'matrix', label: '', kol: 4, ok: ['1/2', '3', '-pi/4', '2'], kop: ['a', 'b', 'c', 'd'], hulp: 'Een breuk typ je met /, π als pi.' },
        { type: 'getal', label: 'De periode is', ok: '2pi/3', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] }
      ],
      tip: 'Werk eerst het minteken weg: $-\\sin\\alpha=\\sin(\\alpha+\\pi)$. Zet daarna 3 buiten haakjes.',
      uitwerking: '$f(x)=\\dfrac{1}{2}\\sin\\left(3x-\\dfrac{\\pi}{4}+\\pi\\right)+2$\n$=\\dfrac{1}{2}\\sin\\left(3x+\\dfrac{3\\pi}{4}\\right)+2$\n$=\\dfrac{1}{2}\\sin\\left(3\\left(x+\\dfrac{\\pi}{4}\\right)\\right)+2$\n$a=\\dfrac{1}{2}$, $b=3$, $c=-\\dfrac{\\pi}{4}$, $d=2$ en $p=\\dfrac{2\\pi}{3}$' },
    { id: 'q3', onderwerp: 'Voorschrift uit een grafiek', pt: 3, opgave: 'De grafiek hoort bij $g(x)=a\\sin\\left(b(x-c)\\right)+d$ met $a>0$, $b>0$. Neem voor $c$ de kleinste positieve waarde.',
      fig: { x: [-3, 8], y: [-5, 3], krommen: [{ f: '3sin(pi/2*(x-1))-1' }] },
      velden: [ { type: 'matrix', label: '', kol: 4, ok: ['3', 'pi/2', '1', '-1'], kop: ['a', 'b', 'c', 'd'], hulp: 'Typ π als pi (bv. 3pi/2).' } ],
      tip: '$d$ ligt midden tussen maximum en minimum. $c$ is waar de grafiek stijgend door de evenwichtslijn gaat.',
      uitwerking: '$a=\\dfrac{2-(-4)}{2}=3$ en $d=\\dfrac{2+(-4)}{2}=-1$\n$p=4$, dus $b=\\dfrac{2\\pi}{4}=\\dfrac{\\pi}{2}$\nStijgend door $y=-1$ bij $x=1$, dus $c=1$\n$g(x)=3\\sin\\left(\\dfrac{\\pi}{2}(x-1)\\right)-1$' },
    { id: 'q4', onderwerp: 'Goniometrische vergelijkingen', pt: 5, opgave: 'Los op in radialen.',
      velden: [
        { type: 'verz', label: '$\\sin x=-\\dfrac{\\sqrt{3}}{2}$. De oplossingen in $[0\\,,\\,2\\pi\\mathclose{[}$:', ok: ['4pi/3', '5pi/3'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (knop π voor pi).', symbolen: ['{ }', ',', 'π', '/'], toon: '$\\left\\{\\dfrac{4\\pi}{3}\\,,\\,\\dfrac{5\\pi}{3}\\right\\}$', check: { vgl: 'sin(x)=-sqrt(3)/2', bereik: [0, 6.28] } },
        { type: 'verz', label: '$2\\sin\\left(3\\left(x-\\dfrac{\\pi}{6}\\right)\\right)=\\sqrt{2}$. De oplossingen in $\\left[0\\,,\\,\\dfrac{2\\pi}{3}\\right[$:', ok: ['pi/4', '5pi/12'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (knop π voor pi).', symbolen: ['{ }', ',', 'π', '/'], toon: '$\\left\\{\\dfrac{\\pi}{4}\\,,\\,\\dfrac{5\\pi}{12}\\right\\}$', check: { vgl: '2sin(3(x-pi/6))=sqrt(2)', bereik: [0.01, 2.09] } },
        { type: 'getal', label: 'De oplossingen van de tweede vergelijking herhalen zich om de', ok: '2pi/3', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] }
      ],
      tip: 'Zonder eerst de sinus af. Gelijke sinus: $\\alpha+k\\cdot 2\\pi$ of $\\pi-\\alpha+k\\cdot 2\\pi$. Deel daarna **alles** door 3, ook $k\\cdot 2\\pi$.',
      uitwerking: '• $\\sin x=\\sin\\left(-\\dfrac{\\pi}{3}\\right)$: $x=-\\dfrac{\\pi}{3}+k\\cdot 2\\pi\\;\\lor\\;x=\\dfrac{4\\pi}{3}+k\\cdot 2\\pi$ $(k\\in\\text{Z})$, dus in $[0\\,,\\,2\\pi\\mathclose{[}$: $\\dfrac{4\\pi}{3}$ en $\\dfrac{5\\pi}{3}$\n• $\\sin\\left(3\\left(x-\\dfrac{\\pi}{6}\\right)\\right)=\\dfrac{\\sqrt{2}}{2}=\\sin\\dfrac{\\pi}{4}$\n$\\iff 3\\left(x-\\dfrac{\\pi}{6}\\right)=\\dfrac{\\pi}{4}+k\\cdot 2\\pi\\;\\lor\\;3\\left(x-\\dfrac{\\pi}{6}\\right)=\\dfrac{3\\pi}{4}+k\\cdot 2\\pi$\n$\\iff x=\\dfrac{\\pi}{4}+k\\cdot\\dfrac{2\\pi}{3}\\;\\lor\\;x=\\dfrac{5\\pi}{12}+k\\cdot\\dfrac{2\\pi}{3}\\quad(k\\in\\text{Z})$' },
    { id: 'q5', onderwerp: 'Sinusmodel', pt: 4, opgave: 'Iemand doet squats. De heup beweegt tussen 50 cm en 90 cm boven de grond, 20 keer per minuut. Op $t=0$ (in seconden) gaat de heup stijgend door haar gemiddelde hoogte. De hoogte is $h(t)=a\\sin(bt)+d$.',
      velden: [
        { type: 'matrix', label: '', kol: 3, ok: ['20', '2pi/3', '70'], kop: ['a', 'b', 'd'], hulp: 'Typ π als pi (bv. 3pi/2).' },
        { type: 'getal', label: 'Na een tijdje gaat het tempo naar 30 squats per minuut. De nieuwe $b$ is', ok: 'pi', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] }
      ],
      tip: 'De periode is de tijd voor 1 squat. Bereken die eerst in seconden.',
      uitwerking: '$a=\\dfrac{90-50}{2}=20$ en $d=\\dfrac{90+50}{2}=70$\n20 keer per minuut: $p=3$ s, dus $b=\\dfrac{2\\pi}{3}$: $h(t)=20\\sin\\left(\\dfrac{2\\pi}{3}t\\right)+70$\n30 keer per minuut: $p=2$ s, dus $b=\\dfrac{2\\pi}{2}=\\pi$' }
  ]
});
