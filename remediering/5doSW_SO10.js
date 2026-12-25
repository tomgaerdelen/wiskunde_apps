REM_REGISTREER({
  klas: '5doSW', id: 'SO10', titel: 'SO 5 Goniometrische functies en vergelijkingen',
  leerstof: 'Periode en amplitude, standaardvorm, voorschrift uit een grafiek, sinusmodel en goniometrische vergelijkingen (zonder laptop).', sem: 2,
  vragen: [
    { id: 'q2', onderwerp: 'Periode en amplitude uit een voorschrift', pt: 2, opgave: 'Bepaal de periode en de amplitude.',
      velden: [
        { type: 'matrix', label: '$f(x)=\\dfrac{1}{3}\\sin\\left[\\dfrac{\\pi}{5}(x-2)\\right]+4$', kol: 2, ok: ['10', '1/3'], kop: ['\\text{periode}', '\\text{amplitude}'] },
        { type: 'matrix', label: '$g(x)=6\\sin\\left[\\dfrac{3}{2}(x+1)\\right]-2$', kol: 2, ok: ['4pi/3', '6'], kop: ['\\text{periode}', '\\text{amplitude}'], hulp: 'Typ π als pi (bv. 7pi/2).' }
      ],
      tip: '$p=\\dfrac{2\\pi}{b}$. Delen door een breuk is vermenigvuldigen met het omgekeerde.',
      uitwerking: '$f$: $p=\\dfrac{2\\pi}{b}=\\dfrac{2\\pi}{\\frac{\\pi}{5}}=10$, amplitude $\\dfrac{1}{3}$\n$g$: $p=\\dfrac{2\\pi}{\\frac{3}{2}}=\\dfrac{4\\pi}{3}$, amplitude $6$' },
    { id: 'q5', onderwerp: 'Standaardvorm', pt: 3, opgave: 'Schrijf $f(x)=-2\\sin\\left(2x-\\dfrac{\\pi}{3}\\right)+1$ in de vorm $a\\sin[b(x-c)]+d$ met $a>0$ en $b>0$.',
      velden: [
        { type: 'mc', ok: 3, opties: ['$2\\sin\\left[2\\left(x-\\dfrac{\\pi}{6}\\right)\\right]+1$', '$2\\sin\\left[2\\left(x+\\dfrac{2\\pi}{3}\\right)\\right]+1$', '$-2\\sin\\left[2\\left(x-\\dfrac{\\pi}{6}\\right)\\right]+1$', '$2\\sin\\left[2\\left(x+\\dfrac{\\pi}{3}\\right)\\right]+1$', '$2\\sin\\left[2\\left(x+\\dfrac{\\pi}{3}\\right)\\right]-1$'], label: '$f(x)=$', waarom: ['Je liet het minteken gewoon weg. Gebruik $-\\sin\\alpha=\\sin(\\alpha+\\pi)$.', 'Je zette 2 buiten haakjes, maar deelde de rest niet door 2.', 'Dit is dezelfde functie, maar $a$ moet positief zijn. Gebruik $-\\sin\\alpha=\\sin(\\alpha+\\pi)$.', '', 'Het minteken voor de sinus verandert niets aan $d$.'] },
        { type: 'getal', label: 'In die vorm is $c=$', ok: '-pi/3', toon: '$-\\dfrac{\\pi}{3}$', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] },
        { type: 'kies', label: 'De evenwichtslijn is', opties: ['y = 1', 'y = −1', 'y = 2', 'x = 1'], ok: 'y = 1' }
      ],
      tip: 'Werk eerst het minteken weg: $-\\sin\\alpha=\\sin(\\alpha+\\pi)$. Zet dan 2 buiten haakjes.',
      uitwerking: '$f(x)=-2\\sin\\left(2x-\\dfrac{\\pi}{3}\\right)+1$\n$=2\\sin\\left(2x-\\dfrac{\\pi}{3}+\\pi\\right)+1$\n$=2\\sin\\left(2x+\\dfrac{2\\pi}{3}\\right)+1$\n$=2\\sin\\left[2\\left(x+\\dfrac{\\pi}{3}\\right)\\right]+1$\n$a=2$, $b=2$ dus $p=\\pi$, $c=-\\dfrac{\\pi}{3}$, evenwichtslijn $y=1$' },
    { id: 'q7', onderwerp: 'Voorschrift uit een grafiek', pt: 2, opgave: 'Je ziet de grafieken van $f(x)=\\sin\\left[\\dfrac{\\pi}{2}(x-1)\\right]+1$ (blauw) en $g(x)=a\\sin[b(x-c)]+d$ (oranje). Bepaal $g$.',
      fig: { x: [-1, 6], y: [-2, 4], krommen: [{ f: 'sin(pi/2*(x-1))+1', naam: 'f', naamX: 2.3 }, { f: '2sin(pi*(x-1))+1', naam: 'g', naamX: 3.6 }] },
      velden: [
        { type: 'matrix', label: '', kol: 4, ok: ['2', 'pi', '1', '1'], kop: ['a', 'b', 'c', 'd'], hulp: 'Typ π als pi (bv. 3pi/2).' }
      ],
      tip: 'Neem over wat gelijk is bij $f$ en $g$. Lees daarna de amplitude en de periode van $g$ af.',
      uitwerking: '$c_g=c_f=1$ (zelfde start) en $d_g=d_f=1$ (zelfde evenwichtslijn)\n$a_g=\\dfrac{3-(-1)}{2}=2$\n$p_g=2$, dus $b_g=\\dfrac{2\\pi}{2}=\\pi$\n$g(x)=2\\sin[\\pi(x-1)]+1$' },
    { id: 'q8', onderwerp: 'Sinusmodel', pt: 3, opgave: 'Een wielrenner trapt 60 keer per minuut rond. Een pedaal beweegt tussen 10 cm en 44 cm hoogte. Op $t=0$ (in seconden) gaat het pedaal stijgend door zijn gemiddelde hoogte. De hoogte is $h(t)=a\\sin(bt)+d$.',
      velden: [
        { type: 'matrix', label: '', kol: 3, ok: ['17', '2pi', '27'], kop: ['a', 'b', 'd'], hulp: 'Typ π als pi (bv. 3pi/2).' },
        { type: 'getal', label: 'De renner trapt nu dubbel zo snel rond. De nieuwe $b$ is', ok: '4pi', hulp: 'Typ π met de knop π.', symbolen: ['π', '/'] }
      ],
      tip: 'De periode is de tijd voor 1 toer. Dubbel zo snel trappen betekent een periode die dubbel zo klein is.',
      uitwerking: '$a=\\dfrac{44-10}{2}=17$ en $d=\\dfrac{44+10}{2}=27$\n60 keer per minuut: $p=1$ s, dus $b=\\dfrac{2\\pi}{1}=2\\pi$: $h(t)=17\\sin(2\\pi t)+27$\nDubbel zo snel: $p=\\dfrac{1}{2}$ s, dus $b=\\dfrac{2\\pi}{\\frac{1}{2}}=4\\pi$' },
    { id: 'q11', onderwerp: 'Goniometrische vergelijking (1)', pt: 2, opgave: 'Los op in radialen: $\\cos x=-\\dfrac{\\sqrt{2}}{2}$. Je krijgt $x=\\alpha+k2\\pi\\;\\lor\\;x=\\beta+k2\\pi$ ($k\\in\\text{Z}$). Geef $\\alpha$ en $\\beta$ in $[0,\\,2\\pi\\mathclose{[}$.',
      velden: [
        { type: 'verz', label: '', ok: ['3pi/4', '5pi/4'], hulp: 'Typ de twee waarden tussen accolades, gescheiden door een komma (knop π voor pi).', check: { vgl: 'cos(x)=-sqrt(2)/2', bereik: [0, 6.28] } }
      ],
      tip: 'Gelijke cosinus: de hoeken zijn gelijk of tegengesteld.',
      uitwerking: '$\\cos x=-\\dfrac{\\sqrt{2}}{2}=\\cos\\dfrac{3\\pi}{4}$\n$x=\\dfrac{3\\pi}{4}+k2\\pi\\;\\lor\\;x=-\\dfrac{3\\pi}{4}+k2\\pi$ met $k\\in\\text{Z}$\nIn $[0,\\,2\\pi\\mathclose{[}$: $\\dfrac{3\\pi}{4}$ en $-\\dfrac{3\\pi}{4}+2\\pi=\\dfrac{5\\pi}{4}$' },
    { id: 'q10', onderwerp: 'Goniometrische vergelijking (2)', pt: 3, opgave: 'Los op in radialen: $2\\cos\\left[2\\left(x-\\dfrac{\\pi}{6}\\right)\\right]=1$.',
      velden: [
        { type: 'verz', label: 'De oplossingen in $[0,\\,\\pi\\mathclose{[}$:', ok: ['0', 'pi/3'], hulp: 'Typ de oplossingen tussen accolades, met π via de knop π.', symbolen: ['{ }', ',', 'π', '/'], toon: '$\\left\\{0,\\,\\dfrac{\\pi}{3}\\right\\}$', check: { vgl: '2cos(2(x-pi/6))=1', bereik: [-0.01, 3.14] } },
        { type: 'kies', label: 'Deze oplossingen herhalen zich om de', opties: ['π/2', 'π', '2π', 'π/3'], ok: 'π' }
      ],
      tip: 'Zonder eerst de cosinus af. Deel daarna **alles** door 2, ook $k2\\pi$.',
      uitwerking: '$\\cos\\left[2\\left(x-\\dfrac{\\pi}{6}\\right)\\right]=\\dfrac{1}{2}=\\cos\\dfrac{\\pi}{3}$\n$\\iff 2\\left(x-\\dfrac{\\pi}{6}\\right)=\\dfrac{\\pi}{3}+k2\\pi\\;\\lor\\;2\\left(x-\\dfrac{\\pi}{6}\\right)=-\\dfrac{\\pi}{3}+k2\\pi$\n$\\iff x-\\dfrac{\\pi}{6}=\\dfrac{\\pi}{6}+k\\pi\\;\\lor\\;x-\\dfrac{\\pi}{6}=-\\dfrac{\\pi}{6}+k\\pi$\n$\\iff x=\\dfrac{\\pi}{3}+k\\pi\\;\\lor\\;x=k\\pi\\quad(k\\in\\text{Z})$' }
  ]
});
