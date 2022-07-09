const quadro = document.getElementById('pixel-board');
const opcoesCor = document.getElementById('color-palette');
const cores = document.getElementsByClassName('color');
const botao = document.getElementById('clear-board');
const pixels = document.getElementsByClassName('pixel');
let selectedColor = document.createElement('class');
selectedColor = 'black';
const preto = document.getElementsByClassName('preto');
const vermelho = document.getElementsByClassName('vermelho');
const azul = document.getElementsByClassName('azul');
const amarelo = document.getElementsByClassName('amarelo');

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

function removerCor() {
  for (let index = 0; index < cores.length; index += 1) {
    cores[index].classList.remove('selected');
  }
}

opcoesCor.addEventListener('click', removerCor);

function corPreto() {
  removerCor();
  selectedColor = 'black';
  preto[0].classList.add('selected');
}

preto[0].addEventListener('click', corPreto);

function corVermelho() {
  removerCor();
  selectedColor = 'red';
  vermelho[0].classList.add('selected');
}

vermelho[0].addEventListener('click', corVermelho);

function corAzul() {
  removerCor();
  selectedColor = 'blue';
  azul[0].classList.add('selected');
}

azul[0].addEventListener('click', corAzul);

function corAmarelo() {
  removerCor();
  selectedColor = 'yellow';
  amarelo[0].classList.add('selected');
}

amarelo[0].addEventListener('click', corAmarelo);

function pintar(event) {
  event.target.style.backgroundColor = selectedColor;
}

quadro.addEventListener('click', pintar);

function limparQuadro() {
  for (let i = 0; i < pixels.length; i += 1) {
    pixels[i].style.backgroundColor = 'white';
  }
}

botao.addEventListener('click', limparQuadro);
