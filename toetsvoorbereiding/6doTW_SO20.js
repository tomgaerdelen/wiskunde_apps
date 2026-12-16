REM_REGISTREER({
  klas: '6doTW', id: 'SO20', titel: 'SO 12 Parabool en ellips',
  leerstof: 'Raaklijn en normaal aan een parabool, raaklijnen uit een punt, raaklijnen aan een ellips met een gegeven richting en een toepassing van de brandpunten (GeoGebra toegelaten).', sem: 2, minuten: 28,
  vragen: [
    { id: 'q1', onderwerp: 'Raaklijn en normaal aan een parabool', pt: 3,
      opgave: 'Gegeven de parabool $y^2=18x$ en het punt $P(8,12)$ erop.',
      velden: [
        { type: 'expr', label: 'De raaklijn in $P$: $y=$', ok: '3x/4+6', hulp: 'Typ een uitdrukking in x.' },
        { type: 'getal', label: 'De normaal in $P$ snijdt de $x$-as in $N$. $x_N=$', ok: '17', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'De raaklijn in $P$ snijdt de $x$-as in $S$. $x_S=$', ok: '-8', hulp: 'Typ een getal.' }
      ],
      tip: 'Raaklijn: $y\\,y_1=p\\,(x+x_1)$. De normaal staat loodrecht op de raaklijn.',
      uitwerking: '$2p=18\\iff p=9$\n$t$: $12y=9(x+8)\\iff y=\\dfrac34x+6$\n$n$: $y-12=-\\dfrac43(x-8)$; $y=0$: $x_N=17$\nRaaklijn met $y=0$: $x_S=-8$' },
    { id: 'q2', onderwerp: 'Raaklijnen uit een punt', pt: 3,
      opgave: 'Uit het punt $Q(-3,1)$ trekt men de twee raaklijnen aan de parabool $y^2=8x$. Bepaal hun vergelijkingen.',
      velden: [
        { type: 'expr', label: 'De raaklijn met positieve rico: $y=$', ok: '2x/3+3', hulp: 'Typ een uitdrukking in x.' },
        { type: 'expr', label: 'De raaklijn met negatieve rico: $y=$', ok: '-x-2', hulp: 'Typ een uitdrukking in x.' }
      ],
      tip: 'De raaklijn in het raakpunt $D(x_1,y_1)$ is $y\\,y_1=4\\,(x+x_1)$. Vul $Q$ in en gebruik dat $D$ op de parabool ligt.',
      uitwerking: '$p=4$: $t\\leftrightarrow y\\,y_1=4(x+x_1)$\n$Q\\in t\\iff y_1=4(x_1-3)$\n$D\\in\\mathcal{P}\\iff 16(x_1-3)^2=8x_1$\n$\\iff 2x_1^2-13x_1+18=0\\iff x_1=\\dfrac92$ of $x_1=2$\n$D_1\\left(\\dfrac92,6\\right)$: $y=\\dfrac23x+3$\n$D_2(2,-4)$: $y=-x-2$' },
    { id: 'q3', onderwerp: 'Raaklijnen aan een ellips', pt: 3,
      opgave: 'Gegeven de ellips $\\dfrac{x^2}{16}+\\dfrac{y^2}{9}=1$. Twee raaklijnen zijn evenwijdig met de rechte $x+y=0$. Bepaal het raakpunt met $x>0$ en de vergelijking van de raaklijn daar.',
      velden: [
        { type: 'matrix', label: 'Raakpunt $T$:', kol: 2, ok: ['16/5', '9/5'], kop: ['x', 'y'], hulp: 'Exact: breuken met /.' },
        { type: 'expr', label: 'Raaklijn: $y=$', ok: '-x+5', hulp: 'Typ een uitdrukking in x.' }
      ],
      tip: 'De raaklijn in $(x_1,y_1)$ is $\\dfrac{x\\,x_1}{16}+\\dfrac{y\\,y_1}{9}=1$. Stel haar rico gelijk aan $-1$ en gebruik dat $T$ op de ellips ligt.',
      uitwerking: 'Rico raaklijn: $-\\dfrac{9x_1}{16y_1}=-1\\iff y_1=\\dfrac{9}{16}x_1$\n$\\dfrac{x_1^2}{16}+\\dfrac{9x_1^2}{256}=1\\iff x_1^2=\\dfrac{256}{25}$\nMet $x_1>0$: $T\\left(\\dfrac{16}{5},\\dfrac95\\right)$\n$t$: $\\dfrac{x}{5}+\\dfrac{y}{5}=1\\iff y=-x+5$' },
    { id: 'q4', onderwerp: 'Toepassing: brandpunten', pt: 2,
      opgave: 'Een fluistergalerij heeft een elliptische plattegrond van 10 m lang en 8 m breed. Twee mensen staan in de brandpunten.',
      velden: [
        { type: 'getal', label: 'Afstand tussen de twee mensen (m):', ok: '6', check: { waarde: '2*sqrt(25-16)' }, hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Lengte van de weg die een geluid via één weerkaatsing aan de wand aflegt (m):', ok: '10', hulp: 'Typ een getal.' }
      ],
      tip: '$c^2=a^2-b^2$. Voor elk punt van een ellips is de som van de afstanden tot de brandpunten gelijk aan $2a$.',
      uitwerking: '$a=5$, $b=4$, $c=\\sqrt{25-16}=3$, dus de afstand is $2c=6$ m\nVolgens de definitie van de ellips is $|PF_1|+|PF_2|=2a=10$ m' }
  ]
});
