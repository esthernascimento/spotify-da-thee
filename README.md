# Spotify Clone

Clone da interface do Spotify focado em busca em tempo real de artistas, navegação por categorias e design responsivo.

> **Versão anterior:** Este projeto é uma evolução da primeira versão publicada em 8 de fevereiro de 2025: [esthernascimento/SPOTIFY](https://github.com/esthernascimento/SPOTIFY).

## ✨ Funcionalidades

- **Saudação dinâmica:** Exibe *Bom dia*, *Boa tarde* ou *Boa noite* conforme o horário do usuário.
- **Busca em tempo real com debounce:** Filtra artistas automaticamente após 300ms da última digitação, evitando requisições desnecessárias.
- **Cancelamento de requisições (`AbortController`):** Cancela buscas anteriores caso o usuário continue digitando, garantindo que apenas o resultado mais recente seja exibido.
- **Fallback automático para JSON local:** Tenta consultar a API via `json-server` (`http://localhost:3000/artists`). Se o servidor não estiver rodando, carrega e filtra automaticamente os dados de `./api-artists/artists.json`.
- **Fallback de imagens:** Caso a foto de um artista falhe ao carregar, exibe um avatar com as iniciais do nome.
- **Botão de play/pause interativo:** Alterna o estado visual nos cards de artistas.
- **Atalhos e acessibilidade:** Suporte à tecla `Esc` para limpar a busca e voltar ao início, `aria-live`, rótulos `aria-label`, `focus-visible` e suporte a `prefers-reduced-motion`.
- **Catálogo completo:** 100 artistas brasileiros e internacionais com fotos atualizadas via API pública do Deezer e Spotify.
- **Layout responsivo:** Adaptado para desktop, tablet e mobile.

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, Media Queries e transições)
- JavaScript (Vanilla ES6+ — `fetch`, `async/await`, `AbortController`)
- JSON Server (opcional, para simular API REST)
- Python 3 + `requests` (script utilitário para atualizar imagens dos artistas)
- Google Fonts (*DM Sans*) e Font Awesome 5

## 📁 Estrutura de arquivos

```text
spotify-da-thee/
├── api-artists/
│   └── artists.json       # Base local com 100 artistas
├── css/
│   └── style.css          # Estilos e responsividade
├── js/
│   └── script.js          # Lógica de busca, renderização e eventos
├── src/
│   └── assets/
│       ├── icons/         # Logos e ícones da interface
│       └── playlist/      # Capas das categorias musicais
├── atualizar_fotos.py     # Script Python para buscar fotos reais via Deezer API
└── index.html             # Estrutura principal da página
```

## 🚀 Como executar

### Opção 1: Apenas com o JSON local (mais rápido)
1. Clone o repositório:
   ```bash
   git clone https://github.com/esthernascimento/NOME-DO-NOVO-REPO.git
   cd NOME-DO-NOVO-REPO
   ```
2. Abra o arquivo `index.html` usando um servidor local (como a extensão **Live Server** no VS Code).
   > **Nota:** É necessário usar um servidor local (e não abrir o arquivo direto com `file://`) para que o `fetch('./api-artists/artists.json')` funcione sem bloqueio de CORS.

### Opção 2: Com `json-server` (simulando a API)
1. Instale o `json-server` (caso não tenha):
   ```bash
   npm install -g json-server
   ```
2. Inicie a API apontando para o arquivo de artistas:
   ```bash
   json-server --watch ./api-artists/artists.json --port 3000
   ```
3. Abra o `index.html` com o **Live Server** (ou outro servidor local).

## 🖼️ Atualizando as fotos dos artistas

O arquivo `atualizar_fotos.py` percorre o `artists.json` e substitui eventuais imagens de placeholder (`ui-avatars.com`) por fotos reais usando a API pública do Deezer:

```bash
pip3 install requests
python3 atualizar_fotos.py
```

## 👩🏽‍💻 Autora

Desenvolvido por **Esther Nascimento**.