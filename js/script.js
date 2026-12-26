const URL_API = 'http://localhost:3000/artists';
const URL_LOCAL = './api-artists/artists.json';
const ATRASO_BUSCA_MS = 300;

const campoBusca = document.getElementById('campo-busca');
const botaoVoltar = document.getElementById('botao-voltar');
const secaoInicio = document.getElementById('secao-inicio');
const secaoResultados = document.getElementById('secao-resultados');
const tituloResultados = document.getElementById('titulo-resultados');
const mensagem = document.getElementById('mensagem');
const gradeArtistas = document.getElementById('grade-artistas');
const saudacao = document.getElementById('saudacao');

let temporizador = null;
let controleAtual = null;
let artistasLocais = null;

/* ---------- Utilidades ---------- */

function definirSaudacao() {
  const hora = new Date().getHours();
  if (hora < 12) saudacao.textContent = 'Bom dia';
  else if (hora < 18) saudacao.textContent = 'Boa tarde';
  else saudacao.textContent = 'Boa noite';
}

function gerarIniciais(nome) {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();
}

/* ---------- Dados ---------- */

// Tenta a API (json-server). Se não estiver rodando, usa o JSON local.
async function buscarArtistas(termo, sinal) {
  try {
    const resposta = await fetch(`${URL_API}?name_like=${encodeURIComponent(termo)}`, { signal: sinal });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    return await resposta.json();
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro;
    return filtrarLocal(termo);
  }
}

async function carregarArtistasLocais() {
  if (!artistasLocais) {
    const resposta = await fetch(URL_LOCAL);
    if (!resposta.ok) throw new Error('Não foi possível ler o JSON local.');
    const dados = await resposta.json();
    artistasLocais = dados.artists;
  }
  return artistasLocais;
}

async function filtrarLocal(termo) {
  const lista = await carregarArtistasLocais();
  const termoMinusculo = termo.toLowerCase();
  return lista.filter((artista) => artista.name.toLowerCase().includes(termoMinusculo));
}

/* ---------- Renderização ---------- */

function criarCartao(artista) {
  const cartao = document.createElement('article');
  cartao.className = 'cartao-artista';

  const caixa = document.createElement('div');
  caixa.className = 'caixa-imagem';

  const imagem = document.createElement('img');
  imagem.className = 'imagem-artista';
  imagem.alt = `Foto de ${artista.name}`;
  imagem.loading = 'lazy';
  imagem.src = artista.urlImg;

  // Se a imagem não carregar, mostra as iniciais no lugar
  imagem.addEventListener('error', () => {
    caixa.dataset.iniciais = gerarIniciais(artista.name);
    caixa.classList.add('sem-imagem');
    imagem.remove();
  });

  const botaoTocar = document.createElement('button');
  botaoTocar.className = 'botao-tocar';
  botaoTocar.setAttribute('aria-label', `Tocar ${artista.name}`);
  botaoTocar.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';

  botaoTocar.addEventListener('click', () => {
    const tocando = botaoTocar.dataset.tocando === 'true';
    botaoTocar.dataset.tocando = String(!tocando);
    botaoTocar.setAttribute('aria-label', `${tocando ? 'Tocar' : 'Pausar'} ${artista.name}`);
    botaoTocar.innerHTML = `<i class="fas ${tocando ? 'fa-play' : 'fa-pause'}" aria-hidden="true"></i>`;
  });

  caixa.append(imagem, botaoTocar);

  const nome = document.createElement('span');
  nome.className = 'nome-artista';
  nome.textContent = artista.name;
  nome.title = artista.name;

  const genero = document.createElement('span');
  genero.className = 'genero-artista';
  genero.textContent = artista.genre;

  cartao.append(caixa, nome, genero);
  return cartao;
}

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
  mensagem.hidden = false;
}

function esconderMensagem() {
  mensagem.textContent = '';
  mensagem.hidden = true;
}

function exibirResultados(lista, termo) {
  gradeArtistas.replaceChildren(...lista.map(criarCartao));
  tituloResultados.textContent = `Resultados para "${termo}"`;

  if (lista.length === 0) {
    mostrarMensagem(`Nenhum artista encontrado para "${termo}". Tente outro nome.`);
  } else {
    esconderMensagem();
  }
}

function mostrarInicio() {
  clearTimeout(temporizador);
  if (controleAtual) controleAtual.abort();

  campoBusca.value = '';
  gradeArtistas.replaceChildren();
  esconderMensagem();
  secaoResultados.classList.add('oculto');
  secaoInicio.classList.remove('oculto');
}

function mostrarBusca() {
  secaoInicio.classList.add('oculto');
  secaoResultados.classList.remove('oculto');
}

/* ---------- Fluxo de busca ---------- */

async function executarBusca(termo) {
  if (controleAtual) controleAtual.abort();

  if (!termo) {
    mostrarInicio();
    return;
  }

  controleAtual = new AbortController();
  mostrarBusca();
  gradeArtistas.replaceChildren();
  tituloResultados.textContent = '';
  mostrarMensagem('Buscando artistas...');

  try {
    const lista = await buscarArtistas(termo, controleAtual.signal);
    exibirResultados(lista, termo);
  } catch (erro) {
    if (erro.name === 'AbortError') return;
    mostrarMensagem('Não foi possível carregar os artistas. Verifique sua conexão ou o servidor.');
  }
}

/* ---------- Eventos ---------- */

campoBusca.addEventListener('input', () => {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => {
    executarBusca(campoBusca.value.trim());
  }, ATRASO_BUSCA_MS);
});

campoBusca.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') mostrarInicio();
});

botaoVoltar.addEventListener('click', mostrarInicio);

document.querySelectorAll('[data-acao]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const acao = botao.dataset.acao;

    document.querySelectorAll('[data-acao]').forEach((item) => item.classList.remove('ativo'));
    botao.classList.add('ativo');

    if (acao === 'inicio') mostrarInicio();
    if (acao === 'buscar') campoBusca.focus();
  });
});

/* ---------- Inicialização ---------- */

definirSaudacao();