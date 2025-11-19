/**
 * Servidor Socket.IO para Say My Name
 * Gerencia salas multiplayer e sincronização em tempo real
 */

import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import RoomManager from './room-manager.js'
import GameManager from './game-manager.js'

const app = express()
app.use(cors())
app.use(express.json())

const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

const roomManager = new RoomManager()
const gameManager = new GameManager()

// Rota principal - página de boas-vindas
app.get('/', (req, res) => {
  const rooms = roomManager.getAllRooms()
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Say My Name - Servidor</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .container {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        h1 { margin: 0 0 10px 0; font-size: 2.5em; }
        .status { 
          display: inline-block;
          background: #4ade80;
          color: #064e3b;
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 0.9em;
        }
        .info { 
          background: rgba(255, 255, 255, 0.1);
          padding: 20px;
          border-radius: 10px;
          margin: 20px 0;
        }
        .info p { margin: 10px 0; }
        .api-list {
          background: rgba(0, 0, 0, 0.2);
          padding: 15px;
          border-radius: 8px;
          font-family: 'Courier New', monospace;
        }
        .api-list li { margin: 8px 0; }
        a { color: #93c5fd; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .emoji { font-size: 1.5em; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎮 Say My Name - Servidor</h1>
        <div class="status">✓ SERVIDOR ONLINE</div>
        
        <div class="info">
          <p><strong class="emoji">📊</strong> <strong>Estatísticas:</strong></p>
          <ul>
            <li>Salas ativas: <strong>${rooms.length}</strong></li>
            <li>Jogadores online: <strong>${rooms.reduce((sum, room) => sum + room.players.filter(p => p.isConnected).length, 0)}</strong></li>
            <li>Porta: <strong>3001</strong></li>
          </ul>
        </div>

        <div class="info">
          <p><strong class="emoji">🔌</strong> <strong>API Endpoints:</strong></p>
          <div class="api-list">
            <ul style="list-style: none; padding-left: 0;">
              <li>GET <a href="/health">/health</a> - Status do servidor</li>
              <li>GET <a href="/rooms">/rooms</a> - Listar salas ativas</li>
              <li>WebSocket - Socket.IO em tempo real</li>
            </ul>
          </div>
        </div>

        <div class="info">
          <p><strong class="emoji">💡</strong> <strong>Como usar:</strong></p>
          <ol>
            <li>Servidor está rodando ✓</li>
            <li>Acesse o cliente em: <a href="http://localhost:5173" target="_blank">http://localhost:5173</a></li>
            <li>Crie uma sala e compartilhe o código!</li>
          </ol>
        </div>

        <p style="text-align: center; margin-top: 30px; opacity: 0.7;">
          Desenvolvido com ❤️ usando Node.js + Socket.IO
        </p>
      </div>
    </body>
    </html>
  `)
})

// Rota de health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', rooms: roomManager.getAllRooms().length })
})

// Rota para listar salas (debug)
app.get('/rooms', (req, res) => {
  res.json(roomManager.getAllRooms())
})

// Socket.IO eventos
io.on('connection', (socket) => {
  console.log(`Cliente conectado: ${socket.id}`)

  /**
   * Criar nova sala
   */
  socket.on('create-room', ({ playerName, config }, callback) => {
    try {
      const room = roomManager.createRoom(socket.id, playerName, config)
      socket.join(room.id)
      
      console.log(`Sala criada: ${room.id} por ${playerName}`)
      
      callback({
        success: true,
        room: {
          id: room.id,
          hostId: room.hostId,
          players: room.players,
          config: room.config,
          status: room.status
        }
      })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Entrar em sala existente
   */
  socket.on('join-room', ({ roomId, playerName }, callback) => {
    try {
      const room = roomManager.joinRoom(roomId, socket.id, playerName)
      socket.join(roomId)
      
      console.log(`${playerName} entrou na sala ${roomId}`)
      
      // Notificar outros jogadores
      socket.to(roomId).emit('player-joined', {
        player: room.players[room.players.length - 1],
        players: room.players
      })
      
      callback({
        success: true,
        room: {
          id: room.id,
          hostId: room.hostId,
          players: room.players,
          config: room.config,
          status: room.status,
          gameState: room.gameState
        }
      })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Sair da sala
   */
  socket.on('leave-room', ({ roomId }, callback) => {
    try {
      const room = roomManager.leaveRoom(roomId, socket.id)
      socket.leave(roomId)
      
      if (room) {
        socket.to(roomId).emit('player-left', {
          playerId: socket.id,
          players: room.players
        })
      }
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Iniciar jogo
   */
  socket.on('start-game', ({ roomId, cardsData }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      
      if (!room) {
        throw new Error('Sala não encontrada')
      }
      
      if (room.hostId !== socket.id) {
        throw new Error('Apenas o host pode iniciar o jogo')
      }
      
      // Inicializar estado do jogo
      const gameState = gameManager.initializeGame(room, cardsData)
      roomManager.updateGameState(roomId, gameState)
      
      // Notificar todos os jogadores
      io.to(roomId).emit('game-started', { gameState })
      
      console.log(`Jogo iniciado na sala ${roomId}`)
      
      callback({ success: true, gameState })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Carta correta
   */
  socket.on('card-correct', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room || !room.gameState) {
        throw new Error('Jogo não encontrado')
      }
      
      const result = gameManager.handleCorrect(room.gameState)
      
      if (!result.success) {
        throw new Error(result.reason)
      }
      
      // Atualizar estado
      Object.assign(room.gameState, result)
      
      // Verificar se jogo terminou
      if (result.gameFinished) {
        room.gameState.status = 'finished'
        room.gameState.isActive = false
        room.status = 'finished'
      }
      
      // Notificar todos
      io.to(roomId).emit('game-updated', { 
        gameState: room.gameState,
        action: 'correct'
      })
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Carta errada
   */
  socket.on('card-wrong', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room || !room.gameState) {
        throw new Error('Jogo não encontrado')
      }
      
      const result = gameManager.handleWrong(room.gameState)
      
      if (!result.success) {
        throw new Error(result.reason)
      }
      
      // Atualizar estado
      Object.assign(room.gameState, result)
      
      // Notificar todos
      io.to(roomId).emit('game-updated', { 
        gameState: room.gameState,
        action: 'wrong'
      })
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Finalizar turno
   */
  socket.on('end-turn', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room || !room.gameState) {
        throw new Error('Jogo não encontrado')
      }
      
      const result = gameManager.endTurn(room.gameState, room)
      
      // Atualizar estado
      Object.assign(room.gameState, result)
      
      // Notificar todos
      io.to(roomId).emit('turn-ended', { 
        gameState: room.gameState,
        nextPlayer: gameManager.getCurrentPlayer(room.gameState, room)
      })
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Iniciar turno (após pausa entre turnos)
   */
  socket.on('start-turn', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room || !room.gameState) {
        throw new Error('Jogo não encontrado')
      }
      
      room.gameState.isPaused = false
      
      // Notificar todos
      io.to(roomId).emit('turn-started', { 
        gameState: room.gameState
      })
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Pausar/Continuar jogo
   */
  socket.on('toggle-pause', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room || !room.gameState) {
        throw new Error('Jogo não encontrado')
      }
      
      const result = gameManager.togglePause(room.gameState)
      Object.assign(room.gameState, result)
      
      io.to(roomId).emit('game-paused', { 
        isPaused: room.gameState.isPaused
      })
      
      callback({ success: true })
    } catch (error) {
      callback({ success: false, error: error.message })
    }
  })

  /**
   * Atualizar timer (enviado periodicamente pelo host)
   */
  socket.on('update-timer', ({ roomId, timeLeft }) => {
    const room = roomManager.getRoom(roomId)
    if (room && room.gameState) {
      room.gameState.timeLeft = timeLeft
      socket.to(roomId).emit('timer-updated', { timeLeft })
    }
  })

  /**
   * Desconexão
   */
  socket.on('disconnect', () => {
    console.log(`Cliente desconectado: ${socket.id}`)
    
    // Encontrar salas que o jogador estava
    for (const [roomId, room] of roomManager.rooms) {
      const player = room.players.find(p => p.id === socket.id)
      if (player) {
        roomManager.disconnectPlayer(roomId, socket.id)
        socket.to(roomId).emit('player-disconnected', {
          playerId: socket.id,
          playerName: player.name
        })
      }
    }
  })
})

const PORT = process.env.PORT || 3001

httpServer.listen(PORT, () => {
  console.log(`🎮 Servidor Say My Name rodando na porta ${PORT}`)
  console.log(`http://localhost:${PORT}`)
})

