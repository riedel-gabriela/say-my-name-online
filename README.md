# Say My Name

<div align="center">
  <img src="public/SMN_Logo.png" alt="Say My Name Logo" width="200"/>
</div>

Jogo de adivinhação em equipe com **dois modos**: Local (compartilhamento de tela) e Multiplayer (sistema de salas em tempo real). Desenvolvido com React, Vite, Bootstrap e Socket.IO.

## 🎮 Modos de Jogo

- **Local**: Jogo via compartilhamento de tela (Google Meet, Zoom, etc.)
- **Multiplayer**: Sistema de salas com código. Cada jogador no seu dispositivo, apenas quem joga vê a carta

## 🚀 Início Rápido

### Modo Local

```bash
npm install
npm run dev
```
Acesse: `http://localhost:5173`

### Modo Multiplayer

```bash
# Terminal 1 - Servidor
npm run server:install
npm run server

# Terminal 2 - Cliente
npm install
npm run dev:multiplayer
```
Acesse: `http://localhost:5173/index-multiplayer.html`

## 📖 Regras do Jogo

### Objetivo
Fazer seu time adivinhar palavras através de dicas. **Nunca fale as palavras proibidas!**

### Jogadores
- **Mínimo**: 4 jogadores (2 por time)
- **Máximo**: 12 jogadores (6 por time)
- **Preparação**: 5 cartas por jogador

### 3 Rodadas (mesmas cartas)

**1️⃣ Livre**: Fale, atue, cante. Chutes ilimitados.

**2️⃣ Uma Palavra**: Apenas 1 palavra + mímica. 1 chute por carta.

**3️⃣ Mímica**: Sem falar nada. Chutes ilimitados.

### Pontuação
Soma das cartas acertadas nas 3 rodadas. Time com mais pontos vence!

### Regras Importantes
- 🚫 Não fale palavras proibidas
- ✅ Acertou → carta sai
- ❌ Errou → carta vai pro final
- ⏱️ Timer por turno
- 💡 Memória é fundamental

## 🎯 Como Jogar

### Modo Local

**Configuração (2 salas virtuais):**
1. **Sala Principal**: Todos os jogadores (quem adivinha)
2. **Sala de Controle**: Só quem dá dica + compartilha tela

**Jogar:**
1. Abra o jogo e configure o tempo
2. Compartilhe tela na sala de controle
3. Jogador vê carta e dá dicas
4. Use botões (ou atalhos) para controlar

### Modo Multiplayer

**Criar Sala:**
1. Acesse `http://localhost:5173/index-multiplayer.html`
2. Digite seu nome → Configure tempo → Criar Sala
3. Compartilhe o código com outros jogadores

**Entrar na Sala:**
1. Digite seu nome → Cole o código → Entrar

**Jogar:**
1. Host inicia o jogo
2. Jogador da vez clica "Iniciar Meu Turno"
3. Só ele vê a carta (outros tentam adivinhar)
4. Clica "Acertou" ou "Errou"
5. Timer acaba → próximo jogador

### Jogar em Rede Local

Descubra seu IP:
```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

Edite `src/hooks/useSocket.js`:
```javascript
export const useSocket = (serverUrl = 'http://SEU-IP:3001') => {
```

Acesse de outro dispositivo:
```
http://SEU-IP:5173/index-multiplayer.html
```

## ⌨️ Atalhos

- **Enter** ou **→**: Acertou
- **Espaço** ou **←**: Errou

## 🎨 Personalização

### Adicionar Cartas

Edite `src/data/cardsData.js`:
```javascript
{
  name: "NOME PT",
  nameEs: "NOME ES",
  forbidden: "Palavra1, Palavra2, Palavra3, Palavra4, Palavra5",
  forbiddenEs: "Palabra1, Palabra2, Palabra3, Palabra4, Palabra5"
}
```

### Estilos
- `src/App.css` - Estilos componentes
- `src/index.css` - Estilos globais

## 📝 Scripts

**Cliente:**
```bash
npm run dev                 # Modo local
npm run dev:multiplayer     # Modo multiplayer
npm run build              # Build produção
npm run preview            # Preview build
```

**Servidor:**
```bash
npm run server             # Iniciar servidor
npm run server:install     # Instalar dependências
```

## 📁 Estrutura

```
SayMyName-React/
├── src/
│   ├── components/           # Componentes React
│   │   ├── RoomSelection.jsx
│   │   ├── Lobby.jsx
│   │   └── GameMultiplayer.jsx
│   ├── hooks/
│   │   └── useSocket.js      # Socket.IO hook
│   ├── data/
│   │   └── cardsData.js      # 100+ cartas
│   ├── App.jsx               # Modo local
│   ├── AppMultiplayer.jsx    # Modo multiplayer
│   └── main.jsx / main-multiplayer.jsx
├── server/
│   ├── server.js             # Servidor Socket.IO
│   ├── room-manager.js       # Gerenciamento salas
│   └── game-manager.js       # Lógica do jogo
├── public/                   # Assets estáticos
└── index.html / index-multiplayer.html
```

## 🛠️ Tecnologias

**Frontend:** React 19, Vite, Bootstrap 5, Socket.IO Client

**Backend:** Node.js, Express, Socket.IO

## 🐛 Problemas Comuns

**"Erro ao conectar com o servidor"**
→ Verifique se `npm run server` está rodando

**Página 404 no multiplayer**
→ Use a URL completa: `http://localhost:5173/index-multiplayer.html`

**"Sala não encontrada"**
→ Verifique o código (6 caracteres)

**Status do servidor:**
```bash
curl http://localhost:3001/health
curl http://localhost:3001/rooms
```

## 🚀 Deploy

**Modo Local:** Vercel, Netlify, GitHub Pages, Firebase Hosting

**Modo Multiplayer:**
- Backend: Heroku, Railway, Render, DigitalOcean
- Frontend: Vercel, Netlify, Firebase Hosting

⚠️ Atualizar `serverUrl` em `src/hooks/useSocket.js` para produção

## 📊 Estatísticas

- 🎴 100+ cartas bilíngues (PT/ES)
- 🎮 2 modos de jogo
- 👥 2-12 jogadores
- ⏱️ Timer configurável (10-300s)
- 🌐 Tempo real com Socket.IO

---

**Desenvolvido com ❤️ usando React + Socket.IO**
