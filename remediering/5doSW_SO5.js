REM_REGISTREER({
  klas: '5doSW', id: 'SO5', titel: 'SO 5 Machten en wortelfuncties',
  leerstof: 'H4: rekenen met machten met rationale exponenten en wortels, vereenvoudigen, de functies $a\\cdot\\sqrt[n]{x}$ (grafiek, voorschrift) en een vraagstuk.',
  vragen: [
    { id: 'q1', onderwerp: 'Rekenen met machten (1)', pt: 2, opgave: 'Bereken zonder rekenmachine.',
      velden: [
        { type: 'getal', label: '$16^{-\\frac{3}{4}}=$', ok: '1/8', check: { waarde: '16^(-3/4)' } },
        { type: 'getal', label: '$\\dfrac{\\sqrt[3]{54}\\cdot\\sqrt[3]{4}}{\\sqrt[3]{27}}=$', ok: '2', check: { waarde: '(54*4)^(1/3)/3' } }
      ],
      tip: '$a^{-\\frac{m}{n}}=\\dfrac{1}{\\left(\\sqrt[n]{a}\\right)^m}$. Wortels met dezelfde wortelexponent mag je samennemen.',
      uitwerking: '$16^{-\\frac{3}{4}}=\\dfrac{1}{\\left(\\sqrt[4]{16}\\right)^3}=\\dfrac{1}{2^3}=\\dfrac{1}{8}$\n$\\dfrac{\\sqrt[3]{54\\cdot 4}}{3}=\\dfrac{\\sqrt[3]{216}}{3}=\\dfrac{6}{3}=2$' },
    { id: 'q2', onderwerp: 'Rekenen met machten (2)', pt: 2, opgave: 'Bereken zonder rekenmachine.',
      velden: [
        { type: 'getal', label: '$\\left(\\sqrt{8}\\right)^{\\frac{4}{3}}=$', ok: '4', check: { waarde: 'sqrt(8)^(4/3)' } },
        { type: 'getal', label: '$\\sqrt[5]{\\left(4^5\\right)^3}=$', ok: '64', check: { waarde: '(4^15)^(1/5)' } }
      ],
      uitwerking: '$\\left(8^{\\frac{1}{2}}\\right)^{\\frac{4}{3}}=8^{\\frac{2}{3}}=\\left(\\sqrt[3]{8}\\right)^2=4$\n$\\left(4^{15}\\right)^{\\frac{1}{5}}=4^3=64$' },
    { id: 'q4', onderwerp: 'Vereenvoudigen', pt: 2, opgave: 'Vereenvoudig ($x>0$) en schrijf zonder wortels, als één macht van $x$: $\\dfrac{\\left(\\sqrt{x}\\right)^3\\cdot\\sqrt[3]{x}}{x^2}$',
      velden: [
        { type: 'expr', label: 'Resultaat:', ok: 'x^(-1/6)', dom: [0.3, 5] }
      ],
      uitwerking: '$\\dfrac{x^{\\frac{3}{2}}\\cdot x^{\\frac{1}{3}}}{x^2}=x^{\\frac{9}{6}+\\frac{2}{6}-\\frac{12}{6}}=x^{-\\frac{1}{6}}=\\dfrac{1}{\\sqrt[6]{x}}$' },
    { id: 'q5', onderwerp: 'Grafiek van $a\\cdot\\sqrt[n]{x}$', pt: 1, opgave: 'De grafiek hieronder hoort bij $f(x)=a\\cdot\\sqrt[n]{x}$. Wat weet je over $n$ en $a$?',
      fig: { x: [-8, 8], y: [-5, 5], krommen: [{ f: '-2*x^(1/3)' }] },
      velden: [
        { type: 'mc', ok: 3, opties: ['$n$ even en $a>0$', '$n$ even en $a<0$', '$n$ oneven en $a>0$', '$n$ oneven en $a<0$'], waarom: ['Bij $n$ even bestaat de functie enkel voor $x\\geq 0$.', 'Bij $n$ even bestaat de functie enkel voor $x\\geq 0$.', 'Bij $a>0$ zou de grafiek stijgen.', ''] }
      ],
      uitwerking: 'De grafiek bestaat ook voor $x<0$: $n$ is oneven.\nDe grafiek daalt (rechts van 0 onder de $x$-as): $a<0$.' },
    { id: 'q9', onderwerp: 'Vraagstuk', pt: 3, opgave: 'De lengte (in cm) van een ijspegel na $t$ uur is $L(t)=5\\sqrt[3]{t}$.',
      velden: [
        { type: 'getal', label: '$L(8)=$ (cm)', ok: '10', check: { waarde: '5*8^(1/3)' } },
        { type: 'getal', label: 'Na hoeveel uur is de ijspegel 20 cm?', ok: '64' },
        { type: 'expr', label: 'Schrijf $t$ in functie van $L$ (zonder wortels): $t=$', ok: '(l/5)^3', vars: ['l'], varnaam: { l: 'L' }, dom: [1, 30] }
      ],
      uitwerking: '$L(8)=5\\sqrt[3]{8}=5\\cdot 2=10$ cm\n$5\\sqrt[3]{t}=20 \\iff \\sqrt[3]{t}=4 \\iff t=4^3=64$ uur\n$L=5\\sqrt[3]{t} \\iff \\sqrt[3]{t}=\\dfrac{L}{5} \\iff t=\\left(\\dfrac{L}{5}\\right)^3$' },
    { id: 'q8', onderwerp: 'Voorschrift uit een grafiek', pt: 2, opgave: 'De grafiek is een transformatie van $y=\\sqrt{x}$ van de vorm $g(x)=a\\sqrt{x-c}+d$. Ze start in $(-1,-3)$ en gaat door $(3,1)$. Geef het voorschrift.',
      fig: { x: [-2, 8], y: [-4, 4], krommen: [{ f: '2sqrt(x+1)-3', van: -1 }], punten: [{ x: -1, y: -3 }, { x: 3, y: 1, t: '(3, 1)' }] },
      velden: [
        { type: 'expr', label: '$g(x)=$', ok: '2sqrt(x+1)-3', dom: [0, 6] }
      ],
      tip: 'Het startpunt geeft $c$ en $d$. Vul daarna het tweede punt in om $a$ te vinden.',
      uitwerking: 'Startpunt $(-1,-3)$: $g(x)=a\\sqrt{x+1}-3$\n$g(3)=1 \\iff a\\sqrt{4}-3=1 \\iff 2a=4 \\iff a=2$\n$g(x)=2\\sqrt{x+1}-3$' }
  ]
});
