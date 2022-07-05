const quadro = document.getElementById('pixel-board');

function geraQuadro(t) {
  for (let coluna = 0; coluna < t; coluna += 1) {
    const pixelsColuna = document.createElement('div');
    quadro.appendChild(pixelsColuna);

    for (let linha = 0; linha < t; linha += 1) {
      const pixelsLinha = document.createElement('div');
      pixelsLinha.className = 'pixel';
      quadro.appendChild(pixelsLinha);
    }
  }
}

geraQuadro(5);
