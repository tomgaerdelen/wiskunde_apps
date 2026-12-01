REM_REGISTREER({
  klas: '6doTW', id: 'SO7', titel: 'SO 7 Ruimtemeetkunde',
  leerstof: 'Vergelijkingen van rechten en vlakken: punt op een rechte, snijpunten, onderlinge ligging en een normaalvector.',
  vragen: [
    { id: 'q1', onderwerp: 'Punt op een rechte', pt: 2, opgave: 'De rechte $r$ gaat door $A(1,-2,3)$ en $B(3,0,-1)$.',
      velden: [
        { type: 'mc', label: 'Een richtingsvector $\\overrightarrow{RV}$ van $r$ is', ok: 0, opties: ['$(1,1,-2)$', '$(4,-2,2)$', '$(2,-2,4)$', '$(1,-1,-2)$'], waarom: ['', 'Je telde de coördinaten op: neem $B-A$.', 'Tekenfout: $\\overrightarrow{AB}=B-A=(2,2,-4)$.', 'Tekenfout in de tweede coördinaat: $0-(-2)=2$.'] },
        { type: 'kies', label: 'Ligt $C(5,2,-5)$ op $r$?', opties: ['ja', 'nee'], ok: 'ja' }
      ],
      uitwerking: '$\\overrightarrow{AB}=(2,2,-4)$, dus ook $\\overrightarrow{RV}=(1,1,-2)$\n$C=A+2\\cdot\\overrightarrow{AB}=(1+4,\\,-2+4,\\,3-8)=(5,2,-5)$: ja' },
    { id: 'q11', onderwerp: 'Snijpunt van twee rechten', pt: 3, opgave: 'De rechten $r_1: (x,y,z)=(1,2,-1)+k(2,-1,3)$ en $r_2: (x,y,z)=(4,-2,6)+l(1,2,-1)$ snijden elkaar. Bepaal het snijpunt.',
      velden: [
        { type: 'getal', label: '$x=$', ok: '5' },
        { type: 'getal', label: '$y=$', ok: '0' },
        { type: 'getal', label: '$z=$', ok: '5' }
      ],
      tip: 'Los $k$ en $l$ op uit twee vergelijkingen en controleer in de derde.',
      uitwerking: '$\\begin{cases}1+2k=4+l\\\\2-k=-2+2l\\\\-1+3k=6-l\\end{cases}$\nUit de eerste vergelijking: $l=2k-3$. In de tweede: $2-k=-2+4k-6\\iff 5k=10\\iff k=2$, dus $l=1$.\nControle in de derde: $-1+6=5$ en $6-1=5$ ✓\nSnijpunt: $(5,0,5)$' },
    { id: 'q6', onderwerp: 'Ligging van twee rechten', pt: 2, opgave: 'Gegeven: $r_1: (x,y,z)=(1,0,2)+k(2,1,-1)$ en $r_2: (x,y,z)=(3,1,1)+l(-4,-2,2)$.',
      velden: [
        { type: 'kies', label: 'De onderlinge ligging is', opties: ['snijdend', 'evenwijdig (niet samenvallend)', 'samenvallend', 'kruisend'], ok: 'samenvallend' }
      ],
      tip: 'Zijn de richtingsvectoren evenwijdig? Ligt het steunpunt van $r_2$ op $r_1$?',
      uitwerking: '$(-4,-2,2)=-2\\cdot(2,1,-1)$: evenwijdige richtingen.\n$(3,1,1)$ op $r_1$? $k=1$ geeft $(3,1,1)$ ✓\nDus samenvallend.' },
    { id: 'q5', onderwerp: 'Snijpunt van een rechte en een vlak', pt: 3, opgave: 'Bepaal het snijpunt van $r: (x,y,z)=(1,2,0)+k(1,-1,2)$ en $\\alpha: x+y+z=7$.',
      velden: [
        { type: 'getal', label: '$x=$', ok: '3' },
        { type: 'getal', label: '$y=$', ok: '0' },
        { type: 'getal', label: '$z=$', ok: '4' }
      ],
      uitwerking: 'Invullen: $(1+k)+(2-k)+2k=7 \\iff 3+2k=7 \\iff k=2$\nSnijpunt $(3,0,4)$' },
    { id: 'q12', onderwerp: 'Vlak door drie punten', pt: 2, opgave: 'Het vlak $\\beta$ gaat door $A(2,0,0)$, $B(0,5,0)$ en $C(0,0,4)$. Welke vector is een normaalvector van $\\beta$?',
      velden: [
        { type: 'mc', ok: 2, opties: ['$\\overrightarrow{N}(5,2,4)$', '$\\overrightarrow{N}(4,5,10)$', '$\\overrightarrow{N}(10,4,5)$', '$\\overrightarrow{N}(2,5,4)$'], waarom: ['Controleer: $\\overrightarrow{N}\\cdot\\overrightarrow{AC}=-10+16\\neq 0$.', 'Controleer: $\\overrightarrow{N}\\cdot\\overrightarrow{AB}=-8+25\\neq 0$.', '', 'Controleer: $\\overrightarrow{N}\\cdot\\overrightarrow{AB}=-4+25\\neq 0$.'] }
      ],
      tip: 'Schrijf de asafsnedenvergelijking en werk de noemers weg.',
      uitwerking: '$\\dfrac{x}{2}+\\dfrac{y}{5}+\\dfrac{z}{4}=1$, maal 20: $10x+4y+5z=20$\n$\\overrightarrow{N}(10,4,5)$; controle: $\\overrightarrow{AB}(-2,5,0)$ en $\\overrightarrow{N}\\cdot\\overrightarrow{AB}=-20+20=0$ ✓' }
  ]
});
