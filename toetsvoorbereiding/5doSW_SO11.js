REM_REGISTREER({
  klas: '5doSW', id: 'SO11', titel: 'SO 6 Bewerkingen met matrices',
  leerstof: 'Som, veelvoud, transponeren, matrixproduct, een eigenschap gebruiken en machten (zonder rekenmachine of GeoGebra).', sem: 2, minuten: 20,
  vragen: [
    { id: 'q1', onderwerp: 'Veelvoud en transponeren', pt: 3, opgave: 'Gegeven: $A=\\begin{bmatrix}1&-2\\\\0&3\\\\2&1\\end{bmatrix}$ en $B=\\begin{bmatrix}2&1&0\\\\-1&0&4\\end{bmatrix}$. Bereken $2A-B^T$.',
      velden: [ { type: 'matrix', label: '$2A-B^T=$', kol: 2, ok: ['0', '-3', '-1', '6', '4', '-2'] } ],
      tip: 'Schrijf eerst $B^T$ op (rijen worden kolommen) en daarna $2A$.',
      uitwerking: '$B^T=\\begin{bmatrix}2&-1\\\\1&0\\\\0&4\\end{bmatrix}$ en $2A=\\begin{bmatrix}2&-4\\\\0&6\\\\4&2\\end{bmatrix}$\n$2A-B^T=\\begin{bmatrix}0&-3\\\\-1&6\\\\4&-2\\end{bmatrix}$' },
    { id: 'q2', onderwerp: 'Matrixproduct en een eigenschap', pt: 3, opgave: 'Gegeven: $C=\\begin{bmatrix}2&0\\\\1&-1\\\\0&3\\end{bmatrix}$ en $D=\\begin{bmatrix}1&2&-1\\\\0&1&4\\end{bmatrix}$. Bereken $C\\cdot D$ en leid daaruit $D^T\\cdot C^T$ af, zonder een nieuw product uit te rekenen.',
      velden: [
        { type: 'matrix', label: '$C\\cdot D=$', kol: 3, ok: ['2', '4', '-2', '1', '1', '-5', '0', '3', '12'] },
        { type: 'matrix', label: '$D^T\\cdot C^T=$', kol: 3, ok: ['2', '1', '0', '4', '1', '3', '-2', '-5', '12'] }
      ],
      tip: 'Rij maal kolom. Voor de tweede: $(C\\cdot D)^T=D^T\\cdot C^T$.',
      uitwerking: '$C\\cdot D=\\begin{bmatrix}2&4&-2\\\\1&1&-5\\\\0&3&12\\end{bmatrix}$\n$D^T\\cdot C^T=(C\\cdot D)^T=\\begin{bmatrix}2&1&0\\\\4&1&3\\\\-2&-5&12\\end{bmatrix}$' },
    { id: 'q3', onderwerp: 'Machten', pt: 2, opgave: 'Gegeven: $A=\\begin{bmatrix}0&0&1\\\\0&1&0\\\\1&0&0\\end{bmatrix}$.',
      velden: [
        { type: 'matrix', label: '$A^2=$', kol: 3, ok: ['1', '0', '0', '0', '1', '0', '0', '0', '1'] },
        { type: 'mc', ok: 1, label: 'Wat is dan $A^9$?', opties: ['$I_3$', '$A$', '$9A$', '$O$'], waarom: ['Dat geldt voor een even macht. 9 is oneven.', '', 'Een macht is herhaald vermenigvuldigen, niet optellen.', '$A^2$ is niet de nulmatrix.'] }
      ],
      tip: 'Bereken $A^2$ en kijk wat je herkent. Wat gebeurt er dan met $A^3$, $A^4$, …?',
      uitwerking: '$A^2=A\\cdot A=\\begin{bmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{bmatrix}=I_3$\n$A^9=\\left(A^2\\right)^4\\cdot A=I_3\\cdot A=A$' }
  ]
});
