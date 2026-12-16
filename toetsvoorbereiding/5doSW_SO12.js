REM_REGISTREER({
  klas: '5doSW', id: 'SO12', titel: 'SO 7 Toepassingen op matrices',
  leerstof: 'Betekenis van een matrixproduct, een wegenmatrix en een Lesliematrix (GeoGebra mag).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Matrixproduct in een context', pt: 4, gg: 'rekenwerk', opgave: 'De prijzen (in euro) op drie ijsbanen staan in $T=\\begin{bmatrix}9&6&4\\\\8&5{,}5&5\\\\10&6&3\\end{bmatrix}$ (rijen: baan A, B, C; kolommen: volwassene, kind, huur van schaatsen).\nGezin 1: 2 volwassenen, 2 kinderen, 3 paar gehuurde schaatsen. Gezin 2: 1 volwassene, 3 kinderen, 2 paar gehuurde schaatsen. Deze aantallen staan in $G$ (een kolom per gezin).',
      velden: [
        { type: 'matrix', label: '$H=T\\cdot G=$', kol: 2, ok: ['42', '35', '42', '34.5', '41', '34'], kop: ['\\text{gezin 1}', '\\text{gezin 2}'], zij: ['A', 'B', 'C'] },
        { type: 'mc', ok: 2, label: 'Wat betekenen de elementen van $H$?', opties: ['het aantal personen per gezin', 'de prijs per persoon op elke baan', 'de totale prijs per baan voor elk gezin', 'de totale prijs van de twee gezinnen samen'], waarom: ['Dat staat in $G$.', 'Dat staat in $T$.', '', 'Er is een kolom per gezin: de gezinnen zijn niet samengeteld.'] },
        { type: 'kies', label: 'De voordeligste baan voor gezin 2 is', opties: ['baan A', 'baan B', 'baan C'], ok: 'baan C' }
      ],
      tip: 'Schrijf $G$ als een matrix van 3 rijen (volwassene, kind, schaatsen) en 2 kolommen. Kijk dan rij maal kolom.',
      uitwerking: '$G=\\begin{bmatrix}2&1\\\\2&3\\\\3&2\\end{bmatrix}$\n$H=T\\cdot G=\\begin{bmatrix}42&35\\\\42&34{,}5\\\\41&34\\end{bmatrix}$ (3×2): de totale prijs per baan voor elk gezin' },
    { id: 'q2', onderwerp: 'Wegenmatrix', pt: 4, gg: 'rekenwerk', opgave: 'De figuur toont de eenrichtingspaden in een park tussen de plaatsen $P$, $Q$ en $R$. Een getal bij een pijl is het aantal paden.',
      fig: { svg: '<svg viewBox="0 0 320 240" width="320" height="240" style="max-width:100%;height:auto"><defs><marker id="pijl12" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#1e3a8a"/></marker></defs><path d="M62 172 Q80 80 140 48" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#pijl12)"/><path d="M180 48 Q242 82 260 170" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#pijl12)"/><path d="M70 186 L248 186" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#pijl12)"/><path d="M252 204 Q160 238 68 204" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#pijl12)"/><circle cx="160" cy="38" r="19" fill="#fff" stroke="#c2410c" stroke-width="2"/><circle cx="50" cy="190" r="19" fill="#fff" stroke="#c2410c" stroke-width="2"/><circle cx="270" cy="190" r="19" fill="#fff" stroke="#c2410c" stroke-width="2"/><text x="160" y="43" text-anchor="middle" font-size="15">Q</text><text x="50" y="195" text-anchor="middle" font-size="15">P</text><text x="270" y="195" text-anchor="middle" font-size="15">R</text><text x="74" y="96" font-size="14">1</text><text x="240" y="96" font-size="14">2</text><text x="156" y="178" font-size="14">1</text><text x="156" y="235" font-size="14">1</text></svg>' },
      velden: [
        { type: 'matrix', label: 'Wegenmatrix $M$ (kolom = van, rij = naar):', kol: 3, ok: ['0', '0', '1', '1', '0', '0', '1', '2', '0'], kop: ['P', 'Q', 'R'], zij: ['P', 'Q', 'R'], hoek: '\\text{van}\\rightarrow' },
        { type: 'getal', label: 'Op hoeveel manieren kan je in precies 2 paden van $Q$ naar $P$?', ok: '2', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: 'Op hoeveel manieren kan je in **hoogstens** 3 paden van $P$ naar $R$?', ok: '4', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Kolom = van, rij = naar. Precies 2 paden: $M^2$. Hoogstens 3 paden: $M+M^2+M^3$.',
      uitwerking: '$M=\\begin{bmatrix}0&0&1\\\\1&0&0\\\\1&2&0\\end{bmatrix}$\n$M^2=\\begin{bmatrix}1&2&0\\\\0&0&1\\\\2&0&1\\end{bmatrix}$: van $Q$ (kolom 2) naar $P$ (rij 1): 2 manieren\nIn $M+M^2+M^3$: element rij $R$, kolom $P$: $1+2+1=4$ manieren' },
    { id: 'q3', onderwerp: 'Lesliematrix', pt: 3, gg: 'rekenwerk', opgave: 'Een vossenpopulatie heeft de klassen $[0\\,,\\,1\\mathclose{[}$, $[1\\,,\\,2\\mathclose{[}$ en $[2\\,,\\,3\\mathclose{[}$ (in jaren). 50 % van de jongste dieren en 70 % van de dieren van 1 jaar overleeft een jaar. Een dier van 1 jaar krijgt gemiddeld 1,2 jongen per jaar, een dier van 2 jaar gemiddeld 1,5. Nu zijn er 100, 60 en 40 dieren.',
      velden: [
        { type: 'matrix', label: 'Lesliematrix $L=$', kol: 3, ok: ['0', '1.2', '1.5', '0.5', '0', '0', '0', '0.7', '0'] },
        { type: 'matrix', label: 'Aantallen na 4 jaar (afgerond op gehele dieren):', kol: 1, ok: ['143', '66', '43'], tol: 0.5, zij: ['[0,1[', '[1,2[', '[2,3['] },
        { type: 'kies', label: 'Op lange termijn zal de populatie', opties: ['uitsterven', 'blijven groeien', 'constant blijven'], ok: 'blijven groeien' }
      ],
      tip: 'Vruchtbaarheid in de eerste rij, overlevingskansen onder de diagonaal. Voor de lange termijn: vergelijk twee hoge machten.',
      uitwerking: '$L=\\begin{bmatrix}0&1{,}2&1{,}5\\\\0{,}5&0&0\\\\0&0{,}7&0\\end{bmatrix}$ en $P_0=\\begin{bmatrix}100\\\\60\\\\40\\end{bmatrix}$\n$P_4=L^4\\cdot P_0\\approx\\begin{bmatrix}143\\\\66\\\\43\\end{bmatrix}$\n$P_{10}\\approx\\begin{bmatrix}186\\\\89\\\\59\\end{bmatrix}$ en $P_{30}\\approx\\begin{bmatrix}485\\\\231\\\\154\\end{bmatrix}$: de populatie blijft groeien.' }
  ]
});
