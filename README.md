# Say My Name - Jogo Online (React + Vite + Bootstrap)

<div align="center">
  <img src="public/SMN_Logo.png" alt="Say My Name Logo" width="200"/>
</div>

Uma aplicação web moderna para jogar "Say My Name" com **dois modos de jogo**: Local (via compartilhamento de tela) e **Multiplayer** (sistema de salas em tempo real), desenvolvida com React, Vite, Bootstrap e Socket.IO.

## 🎮 Modos de Jogo

### 🏠 Modo Local (Original)
- Jogo via compartilhamento de tela (Google Meet, Zoom, etc.)
- Necessita duas salas para jogar: uma para passar a carta para o jogador que dará a pista e outra para os adivinhadores escutarem a pista
- Ideal para videochamadas

### 🌐 Modo Multiplayer (Novo!)
- Sistema de salas com códigos
- Cada jogador no seu próprio dispositivo
- Sincronização em tempo real
- Apenas o jogador da vez vê a carta
- Ideal para jogar remoto ou presencial

## 🚀 Tecnologias

### Frontend
- **React 19** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool e dev server rápido
- **Bootstrap 5** - Framework CSS responsivo
- **React Bootstrap** - Componentes Bootstrap para React
- **Socket.IO Client** - Comunicação em tempo real

### Backend (Multiplayer)
- **Node.js + Express** - Servidor HTTP
- **Socket.IO** - WebSockets para comunicação em tempo real
- **Gerenciamento de salas** - Sistema de salas e jogadores

## 📦 Instalação

### Modo Local

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse `http://localhost:5173` no navegador

### Modo Multiplayer

1. Instale as dependências do cliente:
```bash
npm install
```

2. Instale as dependências do servidor:
```bash
npm run server:install
```

3. Inicie o servidor (Terminal 1):
```bash
npm run server
```

4. Inicie o cliente (Terminal 2):
```bash
npm run dev:multiplayer
```

5. Acesse no navegador:
   - **http://localhost:5173/index-multiplayer.html** (modo multiplayer)
   - **http://localhost:5173/** (modo local)
   - **http://localhost:3001** (painel do servidor)

## 🏗️ Build para Produção

Para criar uma build de produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`. Para visualizar a build:

```bash
npm run preview
```

## 📖 Manual do Jogo - Say My Name

### 🎭 Sobre o Jogo

**"Um jogo de mímica com poucas palavras pra quem acha que sabe muito"**

Say My Name é um jogo de adivinhação em equipe onde os jogadores tentam fazer seu time descobrir palavras através de dicas, mímica e atuação, com restrições que mudam a cada rodada.

### 👥 Jogadores

- **Mínimo**: 4 jogadores (2 por time)
- **Máximo**: 12 jogadores (6 por time)
- **Divisão**: Jogadores divididos em 2 times

### 🎴 Preparação

- **5 cartas por jogador** são escolhidas aleatoriamente
- Exemplo: 8 jogadores = 40 cartas no jogo
- As cartas são sobre temas generalizados
- **Importante**: O nome das palavras-chave **NÃO** pode ser falado

### 🎯 Objetivo

Fazer seu time adivinhar o maior número de cartas possível em cada rodada. O time com mais cartas acertadas ao final das 3 rodadas vence!

### 📋 Como Jogar

#### 🔄 Estrutura da Partida

A partida é dividida em **3 rodadas**, todas jogadas com as **mesmas cartas**. Ter boa memória vai ajudar muito!

#### 1️⃣ Primeira Rodada: "Livre"

**O que pode fazer:**
- 🗣️ **Falar** (quantas palavras quiser)
- 🎭 **Atuar** / fazer mímica
- 🎵 **Cantar**
- ⏭️ **Passar** a carta

**Regras:**
- ✅ O time pode **chutar quantas vezes quiser**
- ❌ **Não pode falar as palavras proibidas**

#### 2️⃣ Segunda Rodada: "Uma Palavra"

**O que pode fazer:**
- 🗣️ **Falar UMA única palavra**
- 🎭 **Atuar** / fazer mímica
- ⏭️ **Passar** a carta

**Regras:**
- ⚠️ **Apenas UM chute por time** para cada carta
- ❌ **Não pode falar as palavras proibidas**
- 💡 Use a memória da rodada anterior!

#### 3️⃣ Terceira Rodada: "Mímica"

**O que pode fazer:**
- 🎭 **APENAS atuar** / fazer mímica
- ⏭️ **Passar** a carta

**Regras:**
- ✅ O time pode **chutar quantas vezes quiser**
- 🤐 **Não pode falar nada**
- 💪 A rodada mais desafiadora!

### 🏆 Pontuação

1. **Final de cada rodada**: Cada time conta as cartas que acertou
2. **Anotar**: Registre os pontos de cada time
3. **Vencedor**: Time com maior **soma total** das 3 rodadas

**Exemplo:**
```
Time A: Rodada 1 (15) + Rodada 2 (12) + Rodada 3 (10) = 37 pontos
Time B: Rodada 1 (13) + Rodada 2 (14) + Rodada 3 (12) = 39 pontos
🏆 Time B vence!
```

### ⚠️ Regras Importantes

- 🚫 **Nunca fale as palavras proibidas** (listadas em cada carta)
- 🔄 **Mesmas cartas nas 3 rodadas** - memória é fundamental
- ⏱️ **Timer por turno** - cada jogador tem tempo limitado
- 🔀 **Turnos alternados** - jogadores de cada time se alternam
- ✋ **Passar é permitido** - se não souber, passe para a próxima

### 💡 Dicas Estratégicas

1. **Rodada 1**: Seja claro e descritivo, ajude seu time a memorizar
2. **Rodada 2**: Escolha bem sua única palavra, conecte com a rodada anterior
3. **Rodada 3**: Seja expressivo, use gestos claros e exagerados
4. **Comunicação**: Desenvolva sinais e estratégias com seu time
5. **Memória**: Preste atenção nas cartas dos outros times também

---

## 🎮 Como Jogar (Modos Digitais)

### 🏠 Modo Local (Compartilhamento de Tela)

#### ⚠️ IMPORTANTE: Configuração de Duas Salas Virtuais

Para jogar corretamente, você precisa de **DUAS salas virtuais separadas**:

**🎯 Sala Principal (Jogadores que adivinham)**
- Onde ficam todos os jogadores que vão tentar adivinhar
- O jogador da vez **NÃO** deve ver a tela compartilhada nesta sala
- Aqui acontecem as tentativas de adivinhação e a diversão

**📱 Sala de Controle (Quem está dando as dicas)**
- Sala separada onde fica apenas o jogador que está dando as dicas
- Aqui você compartilha a tela mostrando as cartas do jogo
- O jogador vê a carta e as palavras proibidas
- Controla os botões de "Acertou" e "Errou"

#### Passo a Passo

1. **Prepare as salas**: Crie duas salas virtuais (Google Meet, Zoom, etc.)
2. **Abra o jogo**: Acesse `http://localhost:5173`
3. **Configure o tempo**: Defina o tempo da rodada (padrão: 60 segundos)
4. **Inicie uma rodada**: Clique em "Iniciar Jogo" para começar
5. **Compartilhe na sala de controle**: Mostre a carta para o jogador via compartilhamento de tela
6. **Controle o jogo**: Use os botões ou teclas de atalho
7. **Quando o tempo acabar**: Clique "Próximo Jogador" para continuar

---

### 🌐 Modo Multiplayer (Sistema de Salas)

#### Como Funciona

- Cada jogador acessa o jogo no seu próprio dispositivo
- **Apenas o jogador da vez vê a carta e palavras proibidas**
- Outros jogadores veem apenas "Tente adivinhar!"
- Timer sincronizado em tempo real para todos
- Placar atualizado automaticamente

#### Passo a Passo

**1. Criar Sala (Host)**
```
1. Acesse: http://localhost:5173/index-multiplayer.html
2. Digite seu nome
3. Configure tempo por turno (ex: 60s)
4. Clique "Criar Sala"
5. Copie o código da sala (ex: ABC123)
6. Compartilhe o código com os outros jogadores
```

**2. Entrar na Sala (Outros Jogadores)**
```
1. Acesse: http://localhost:5173/index-multiplayer.html
2. Digite seu nome
3. Digite o código da sala recebido
4. Clique "Entrar na Sala"
5. Aguarde o host iniciar o jogo
```

**3. Jogar**
```
1. Host clica "Iniciar Jogo"
2. Primeiro jogador clica "Iniciar Meu Turno"
3. Apenas ele vê a carta e dá dicas
4. Outros tentam adivinhar
5. Clica "✓ Acertou" quando acertarem
6. Clica "✗ Errou" se usarem palavras proibidas
7. Timer acaba → Próximo jogador
8. Repete até acabarem as cartas
```

#### Testar Localmente (Sozinho)

Você pode testar abrindo múltiplas abas:
1. Aba 1: Criar sala
2. Aba 2: Entrar com código
3. Aba 1: Iniciar jogo
4. Alternar entre abas para simular jogadores

#### Jogar em Dispositivos Diferentes

**Mesma rede Wi-Fi:**

1. Descubra seu IP local:
```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

2. Edite `src/hooks/useSocket.js` (linha ~7):
```javascript
// Trocar:
export const useSocket = (serverUrl = 'http://localhost:3001') => {

// Por (use seu IP):
export const useSocket = (serverUrl = 'http://192.168.1.100:3001') => {
```

3. No celular/outro computador:
```
http://SEU-IP:5173/index-multiplayer.html
```

### 🎲 Adaptação Digital do Jogo

**Importante**: Esta versão digital é uma adaptação livre das regras originais, focada em facilitar o jogo online:

**Diferenças da versão original:**
- ✅ Suporta rodadas contínuas (não limitado a 3 rodadas)
- ✅ Cartas erradas voltam para o final da fila
- ✅ Timer configurável por turno
- ✅ Não há divisão automática em times (organize manualmente)
- ✅ Ideal para jogar as **3 rodadas oficiais** manualmente

**Como jogar as 3 rodadas oficiais:**
1. **Configure**: 5 cartas × número de jogadores
2. **Rodada 1**: Jogue normalmente até acabar o tempo/cartas
3. **Rodada 2**: Reinicie com as mesmas cartas, lembre: uma palavra apenas!
4. **Rodada 3**: Reinicie novamente, lembre: só mímica!
5. **Conte os pontos** de cada time em cada rodada

### Controles Rápidos (Ambos os Modos)

- 🎯 Faça os outros adivinharem a palavra
- 🚫 **Não use as palavras proibidas**
- ⏱️ Respeite o tempo limite
- ✅ Acertou = carta sai da fila
- ❌ Errou = carta vai para o final
- 🏆 Objetivo: acertar todas as cartas

## ⌨️ Atalhos de Teclado

- **Enter** ou **Seta Direita**: Carta acertada
- **Espaço** ou **Seta Esquerda**: Carta errada

## 🎯 Funcionalidades

### Modo Local
- ⏱️ Timer configurável por rodada (10-300 segundos)
- 🎯 Sistema de pontuação com acumulação entre turnos
- 🔄 Fila de cartas que se reorganiza automaticamente
- ⏸️ Função de pausar/continuar
- 📱 Interface responsiva para diferentes dispositivos
- ⌨️ Atalhos de teclado para agilidade
- 🇧🇷🇦🇷 Suporte bilíngue (Português/Espanhol)

### Modo Multiplayer (Adicional)
- 🎮 Sistema de salas com códigos únicos
- 👥 Suporte para 2-8 jogadores por sala
- 🔄 Sincronização em tempo real via Socket.IO
- 🎯 Apenas jogador da vez vê a carta
- 👑 Sistema de host (primeiro jogador)
- 🔌 Reconexão automática de jogadores
- 📊 Placar individual e total
- ⏱️ Timer sincronizado entre todos
- 🔁 Alternância automática de turnos
- 📱 Cada jogador no seu dispositivo

## 📁 Estrutura do Projeto

```
SayMyName-React/
├── src/
│   ├── components/
│   │   ├── RoomSelection.jsx     # Tela criar/entrar sala
│   │   ├── Lobby.jsx             # Sala de espera
│   │   └── GameMultiplayer.jsx   # Jogo multiplayer
│   ├── hooks/
│   │   └── useSocket.js          # Hook Socket.IO
│   ├── data/
│   │   └── cardsData.js          # Dados das cartas (40+ cartas)
│   ├── App.jsx                   # Componente principal (modo local)
│   ├── AppMultiplayer.jsx        # Componente principal (multiplayer)
│   ├── main.jsx                  # Entry point modo local
│   ├── main-multiplayer.jsx      # Entry point multiplayer
│   ├── App.css                   # Estilos customizados
│   └── index.css                 # Estilos globais
├── server/
│   ├── server.js                 # Servidor Socket.IO principal
│   ├── room-manager.js           # Gerenciamento de salas
│   ├── game-manager.js           # Lógica do jogo
│   └── package.json              # Dependências do servidor
├── public/                       # Arquivos estáticos
├── index.html                    # HTML modo local
├── index-multiplayer.html        # HTML modo multiplayer
├── package.json                  # Dependências do cliente
└── vite.config.js                # Configuração do Vite
```

## 🎨 Personalização

### Adicionar Novas Cartas

Edite o arquivo `src/data/cardsData.js` e adicione novos objetos ao array:

```javascript
{
  name: "NOME EM PORTUGUÊS",
  nameEs: "NOME EM ESPANHOL",
  forbidden: "Palavra1, Palavra2, Palavra3, Palavra4, Palavra5",
  forbiddenEs: "Palabra1, Palabra2, Palabra3, Palabra4, Palabra5"
}
```

### Personalizar Estilos

Os estilos customizados estão em:
- `src/App.css` - Estilos do componente principal
- `src/index.css` - Estilos globais

Bootstrap está incluído e pode ser usado através dos componentes do React Bootstrap.

## 🧪 Desenvolvimento

O projeto usa:
- **Vite** para desenvolvimento rápido com HMR (Hot Module Replacement)
- **ESLint** para linting do código
- **React 19** com hooks modernos

## 📝 Scripts Disponíveis

### Cliente
- `npm run dev` - Inicia modo local (http://localhost:5173)
- `npm run dev:multiplayer` - Inicia modo multiplayer (http://localhost:5173/index-multiplayer.html)
- `npm run build` - Build modo local para produção
- `npm run build:multiplayer` - Build modo multiplayer para produção
- `npm run preview` - Visualiza build de produção
- `npm run lint` - Executa o linter

### Servidor (Multiplayer)
- `npm run server` - Inicia servidor multiplayer (http://localhost:3001)
- `npm run server:install` - Instala dependências do servidor

## 🏗️ Arquitetura Multiplayer

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   Cliente 1     │◄───────►│  Servidor       │◄───────►│   Cliente 2     │
│   (React)       │  Socket │  (Node.js)      │  Socket │   (React)       │
│                 │   .IO   │                 │   .IO   │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Backend (Server)
- **server.js** - Servidor Socket.IO principal
- **room-manager.js** - Criar/gerenciar salas e jogadores
- **game-manager.js** - Lógica do jogo (turnos, cartas, pontuação)

### Frontend (Client)
- **useSocket.js** - Hook para comunicação Socket.IO
- **RoomSelection** - Criar ou entrar em sala
- **Lobby** - Sala de espera antes do jogo
- **GameMultiplayer** - Jogo sincronizado em tempo real

### Eventos Socket.IO

**Cliente → Servidor:**
- `create-room` - Criar nova sala
- `join-room` - Entrar em sala
- `start-game` - Iniciar jogo
- `card-correct` - Carta acertada
- `card-wrong` - Carta errada
- `end-turn` - Finalizar turno

**Servidor → Cliente:**
- `player-joined` - Jogador entrou
- `game-started` - Jogo iniciou
- `game-updated` - Estado atualizado
- `turn-ended` - Turno finalizado
- `timer-updated` - Timer atualizado

## 🌐 Compatibilidade

### Modo Local
- Funciona em todos os navegadores modernos
- Responsivo para desktop, tablet e mobile
- Não requer servidor backend

### Modo Multiplayer
- Requer Node.js 14+ para executar o servidor
- WebSockets (Socket.IO) para comunicação em tempo real
- Funciona em LAN ou pode ser hospedado online

## 🚀 Deploy

### Modo Local
Pode ser hospedado em:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

### Modo Multiplayer

**Backend (Servidor):**
- Heroku
- Railway
- Render
- DigitalOcean
- AWS EC2

**Frontend (Cliente):**
- Vercel / Netlify / Firebase Hosting

⚠️ **Importante**: Atualizar `serverUrl` em `src/hooks/useSocket.js` para apontar para o servidor em produção.

## 🐛 Troubleshooting

### Erro "Erro ao conectar com o servidor"
→ Verifique se o servidor está rodando (`npm run server`)

### Página 404 no multiplayer
→ Acesse a URL correta: `http://localhost:5173/index-multiplayer.html`

### "Sala não encontrada"
→ Verifique se digitou o código correto (6 caracteres)

### Verificar status do servidor
```bash
# Health check
curl http://localhost:3001/health

# Ver salas ativas
curl http://localhost:3001/rooms
```

## 📊 Estatísticas

- 🎴 **40+ cartas** bilíngues (PT/ES)
- 🎮 **2 modos de jogo** (Local + Multiplayer)
- 👥 Suporte para **2-12 jogadores** (recomendado: 4-12)
- ⏱️ Timer configurável de **10-300 segundos**
- 🌐 **Tempo real** com Socket.IO
- 🎯 **3 rodadas** (oficial) ou modo contínuo
- 🎲 **5 cartas por jogador** (configurável)

## 📄 Licença

Este projeto é de código aberto e está disponível para uso livre.

---

**Desenvolvido com ❤️ usando React + Socket.IO**
