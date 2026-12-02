REM_REGISTREER({
  klas: '5doSW', id: 'SO11', titel: 'SO 11 Bewerkingen met matrices',
  leerstof: 'Som, getal keer matrix, matrixproduct, machten, transponeren en de eigenschap $(A\\cdot B)^T=B^T\\cdot A^T$ (zonder ICT).', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Som en transponeren', pt: 2, opgave: 'Gegeven: $A=\\begin{bmatrix}1&2\\\\0&-1\\\\3&1\\end{bmatrix}$ en $B=\\begin{bmatrix}2&0&1\\\\1&4&-1\\end{bmatrix}$. Bereken $A+2B^T$.',
      velden: [
        { type: 'matrix', label: '$A+2B^T=$', kol: 2, ok: ['5', '4', '0', '7', '5', '-1'] }
      ],
      tip: 'Transponeren: de rijen van $B$ worden kolommen.',
      uitwerking: '$A+2B^T=\\begin{bmatrix}1&2\\\\0&-1\\\\3&1\\end{bmatrix}+2\\cdot\\begin{bmatrix}2&1\\\\0&4\\\\1&-1\\end{bmatrix}=\\begin{bmatrix}5&4\\\\0&7\\\\5&-1\\end{bmatrix}$' },
    { id: 'q2', onderwerp: 'Matrixproduct en een eigenschap', pt: 3, opgave: 'Gegeven: $A=\\begin{bmatrix}1&0&2\\\\3&-1&1\\end{bmatrix}$ en $B=\\begin{bmatrix}2&1\\\\0&4\\\\-1&3\\end{bmatrix}$. Bereken $A\\cdot B$ en leid daaruit $B^T\\cdot A^T$ af zonder een nieuw product uit te rekenen.',
      velden: [
        { type: 'matrix', label: '$A\\cdot B=$', kol: 2, ok: ['0', '7', '5', '2'] },
        { type: 'matrix', label: '$B^T\\cdot A^T=$', kol: 2, ok: ['0', '5', '7', '2'] }
      ],
      tip: 'Welke eigenschap ken je over $(A\\cdot B)^T$?',
      uitwerking: '$2\\times 3\\,\\cdot\\,3\\times 2\\;\\to\\;2\\times 2$\n$A\\cdot B=\\begin{bmatrix}1&0&2\\\\3&-1&1\\end{bmatrix}\\cdot\\begin{bmatrix}2&1\\\\0&4\\\\-1&3\\end{bmatrix}=\\begin{bmatrix}0&7\\\\5&2\\end{bmatrix}$\n$B^T\\cdot A^T=(A\\cdot B)^T=\\begin{bmatrix}0&7\\\\5&2\\end{bmatrix}^T=\\begin{bmatrix}0&5\\\\7&2\\end{bmatrix}$' },
    { id: 'q4', onderwerp: 'Product en verschil', pt: 2, opgave: 'Gegeven: $C=\\begin{bmatrix}1&2\\\\0&3\\\\-1&1\\end{bmatrix}$, $D=\\begin{bmatrix}2&0\\\\1&-1\\end{bmatrix}$ en $E=\\begin{bmatrix}1&1\\\\2&-3\\\\0&4\\end{bmatrix}$. Bereken $(C\\cdot D)-E$.',
      velden: [
        { type: 'matrix', label: '$(C\\cdot D)-E=$', kol: 2, ok: ['3', '-3', '1', '0', '-1', '-5'] }
      ],
      uitwerking: '$C\\cdot D=\\begin{bmatrix}4&-2\\\\3&-3\\\\-1&-1\\end{bmatrix}$\n$(C\\cdot D)-E=\\begin{bmatrix}4&-2\\\\3&-3\\\\-1&-1\\end{bmatrix}-\\begin{bmatrix}1&1\\\\2&-3\\\\0&4\\end{bmatrix}=\\begin{bmatrix}3&-3\\\\1&0\\\\-1&-5\\end{bmatrix}$',
      les: 'Bereken eerst het product op een aparte regel en trek dan pas af. Let op bij min een negatief getal.' },
    { id: 'q7', onderwerp: 'Machten', pt: 2, opgave: 'Gegeven: $A=\\begin{bmatrix}3&-6\\\\1&-2\\end{bmatrix}$.',
      velden: [
        { type: 'matrix', label: '$A^2=$', kol: 2, ok: ['3', '-6', '1', '-2'] },
        { type: 'mc', ok: 1, opties: ['$A^{15}=O$', '$A^{15}=A$', '$A^{15}=15A$', '$A^{15}=I_2$'], label: 'Wat weet je dan over $A^{15}$?', waarom: ['$A^2$ is geen nulmatrix.', '', 'Een macht is herhaald vermenigvuldigen, niet optellen.', '$A^2$ is niet de eenheidsmatrix.'] }
      ],
      uitwerking: '$A^2=\\begin{bmatrix}3&-6\\\\1&-2\\end{bmatrix}\\cdot\\begin{bmatrix}3&-6\\\\1&-2\\end{bmatrix}=\\begin{bmatrix}3&-6\\\\1&-2\\end{bmatrix}=A$\n$A^3=A^2\\cdot A=A\\cdot A=A$, enzovoort: ook $A^{15}=A$' }
  ]
});
