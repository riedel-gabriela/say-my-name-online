/**
 * Gerenciador de Salas
 * Responsável por criar, entrar e gerenciar salas de jogo
 */

class RoomManager {
  constructor() {
    this.rooms = new Map() // Map<roomId, Room>
  }

  /**
   * Cria uma nova sala
   */
  createRoom(hostId, hostName, config) {
    const roomId = this.generateRoomId()
    
    const room = {
      id: roomId,
      hostId,
      players: [
        {
          id: hostId,
          name: hostName,
          isHost: true,
          isConnected: true
        }
      ],
      config: {
        timePerTurn: config?.timePerTurn || 60,
        maxPlayers: config?.maxPlayers || 12
      },
      gameState: null, // será preenchido quando o jogo iniciar
      status: 'waiting', // waiting, playing, finished
      createdAt: Date.now()
    }

    this.rooms.set(roomId, room)
    return room
  }

  /**
   * Jogador entra em uma sala existente
   */
  joinRoom(roomId, playerId, playerName) {
    const room = this.rooms.get(roomId)
    
    if (!room) {
      throw new Error('Sala não encontrada')
    }

    if (room.status === 'finished') {
      throw new Error('Jogo já finalizado')
    }

    if (room.players.length >= room.config.maxPlayers) {
      throw new Error('Sala cheia')
    }

    // Verificar se o jogador já está na sala (reconexão)
    const existingPlayer = room.players.find(p => p.id === playerId)
    if (existingPlayer) {
      existingPlayer.isConnected = true
      return room
    }

    // Adicionar novo jogador
    room.players.push({
      id: playerId,
      name: playerName,
      isHost: false,
      isConnected: true
    })

    return room
  }

  /**
   * Jogador sai da sala
   */
  leaveRoom(roomId, playerId) {
    const room = this.rooms.get(roomId)
    if (!room) return

    const playerIndex = room.players.findIndex(p => p.id === playerId)
    if (playerIndex === -1) return

    const player = room.players[playerIndex]
    
    // Se for o host, transferir para outro jogador
    if (player.isHost && room.players.length > 1) {
      room.players[1].isHost = true
      room.hostId = room.players[1].id
    }

    room.players.splice(playerIndex, 1)

    // Se a sala ficou vazia, remover após 5 minutos
    if (room.players.length === 0) {
      setTimeout(() => {
        if (this.rooms.get(roomId)?.players.length === 0) {
          this.rooms.delete(roomId)
        }
      }, 5 * 60 * 1000)
    }

    return room
  }

  /**
   * Marca jogador como desconectado
   */
  disconnectPlayer(roomId, playerId) {
    const room = this.rooms.get(roomId)
    if (!room) return

    const player = room.players.find(p => p.id === playerId)
    if (player) {
      player.isConnected = false
    }

    return room
  }

  /**
   * Obtém sala por ID
   */
  getRoom(roomId) {
    return this.rooms.get(roomId)
  }

  /**
   * Obtém todas as salas (para admin/debug)
   */
  getAllRooms() {
    return Array.from(this.rooms.values())
  }

  /**
   * Atualiza estado do jogo na sala
   */
  updateGameState(roomId, gameState) {
    const room = this.rooms.get(roomId)
    if (room) {
      room.gameState = gameState
      room.status = gameState.status
    }
    return room
  }

  /**
   * Gera um ID único para a sala (6 caracteres)
   */
  generateRoomId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let roomId
    
    do {
      roomId = ''
      for (let i = 0; i < 6; i++) {
        roomId += chars.charAt(Math.floor(Math.random() * chars.length))
      }
    } while (this.rooms.has(roomId))
    
    return roomId
  }
}

export default RoomManager

