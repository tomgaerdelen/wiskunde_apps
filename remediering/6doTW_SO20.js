REM_REGISTREER({
  klas: '6doTW', id: 'SO20', titel: 'SO 20 Parabool en ellips',
  leerstof: 'Parabool en ellips: raaklijn, normaal en subnormaal, ellips uit een raaklijn en een ingeschreven vierkant.', sem: 2,
  vragen: [
    { id: 'q11', onderwerp: 'Raaklijn aan een parabool', pt: 2, opgave: 'Bepaal de raaklijn aan de parabool $y^2=10x$ in het punt $D(10,10)$.',
      velden: [
        { type: 'expr', label: '$y=$', ok: 'x/2+5', hulp: 'Typ een uitdrukking in x, bv. 5x - 8.' }
      ],
      tip: 'Je mag de formule van de raaklijn gebruiken of impliciet afleiden.',
      uitwerking: '$2p=10\\iff p=5$\n$y\\,y_1=p\\,(x+x_1)$: $10y=5(x+10)\\iff y=\\dfrac{1}{2}x+5$' },
    { id: 'q3', onderwerp: 'Normaal en subnormaal', pt: 3, opgave: 'De raaklijn aan de parabool $y^2=6x$ in $P(6,6)$ heeft rico $\\dfrac{1}{2}$. $Q$ is het voetpunt van de loodlijn uit $P$ op de $x$-as en $N$ het snijpunt van de normaal met de $x$-as.',
      velden: [
        { type: 'getal', label: 'De rico van de normaal is', ok: '-2' },
        { type: 'getal', label: 'De $x$-coördinaat van $N$ is', ok: '9' },
        { type: 'getal', label: '$|QN|=$', ok: '3' }
      ],
      tip: 'Raaklijn en normaal staan loodrecht: het product van de rico\'s is $-1$.',
      uitwerking: '$n\\leftrightarrow y-6=-2(x-6)$\n$y=0$: $-6=-2(x-6)\\iff x=9$, dus $N(9,0)$\n$Q(6,0)$, dus $|QN|=3=p$ (de subnormaal is constant)' },
    { id: 'q9', onderwerp: 'Ellips uit raaklijn en raakpunt', pt: 3, opgave: 'De ellips $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$ raakt in $T(3,1)$ aan de rechte $x+y=4$. Bepaal $a^2$ en $b^2$.',
      velden: [
        { type: 'matrix', label: '', kol: 2, ok: ['12', '4'], kop: ['a^2', 'b^2'] }
      ],
      tip: 'Schrijf de gegeven rechte in de vorm "… = 1" en vergelijk de coëfficiënten.',
      uitwerking: '$t_T\\leftrightarrow\\dfrac{3x}{a^2}+\\dfrac{y}{b^2}=1$\n$x+y=4\\iff\\dfrac{x}{4}+\\dfrac{y}{4}=1$\n$\\dfrac{3}{a^2}=\\dfrac{1}{4}\\iff a^2=12$ en $\\dfrac{1}{b^2}=\\dfrac{1}{4}\\iff b^2=4$\nControle: $\\dfrac{9}{12}+\\dfrac{1}{4}=1$ ok',
      les: 'Deel eerst door het rechterlid zodat er $=1$ staat.' },
    { id: 'q10', onderwerp: 'Ingeschreven vierkant', pt: 3, opgave: 'In de ellips $\\dfrac{x^2}{20}+\\dfrac{y^2}{5}=1$ is een vierkant ingeschreven met zijden evenwijdig met de assen. Bereken de oppervlakte.',
      fig: { x: [-6, 6], y: [-4, 4], sx: 20, sy: 20, krommen: [{ f: 'sqrt(5-x^2/4)', van: -4.47213, tot: 4.47213 }, { f: '-sqrt(5-x^2/4)', van: -4.47213, tot: 4.47213, kleur: '#1e3a8a' }], lijnen: [[-2, -2, 2, -2, '#c2410c'], [2, -2, 2, 2, '#c2410c'], [2, 2, -2, 2, '#c2410c'], [-2, 2, -2, -2, '#c2410c']] },
      velden: [
        { type: 'getal', label: 'Oppervlakte:', ok: '16', hulp: 'Typ een getal.' }
      ],
      tip: 'Een hoekpunt van het vierkant ligt op de rechte $y=x$.',
      uitwerking: 'Hoekpunt $A(x_1,x_1)$ met $x_1>0$: $\\dfrac{x_1^2}{20}+\\dfrac{x_1^2}{5}=1\\iff\\dfrac{5x_1^2}{20}=1\\iff x_1^2=4\\iff x_1=2$ ($-2$ schrappen)\nOppervlakte $=(2x_1)^2=16$' }
  ]
});
