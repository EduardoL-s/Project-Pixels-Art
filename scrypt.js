const quadro = document.getElementById('pixel-board');
const opcoesCor = document.getElementById('color-palette');
const cores = document.getElementsByClassName('color');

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

function selecionarCor(selecionado) {
  for (let index = 0; index < cores.length; index += 1) {
    cores[index].classList.remove('selected');
}
  selecionado.target.classList.add('selected');
}

opcoesCor.addEventListener('click', selecionarCor);
