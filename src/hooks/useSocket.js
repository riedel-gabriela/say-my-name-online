import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

/**
 * Hook customizado para gerenciar conexão Socket.IO
 */
export const useSocket = (serverUrl = 'http://localhost:3001') => {
  const socketRef = useRef(null)
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Criar conexão
    socketRef.current = io(serverUrl, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    const socket = socketRef.current

    // Event listeners
    socket.on('connect', () => {
      console.log('✅ Conectado ao servidor:', socket.id)
      setIsConnected(true)
      setError(null)
    })

    socket.on('disconnect', () => {
      console.log('❌ Desconectado do servidor')
      setIsConnected(false)
    })

    socket.on('connect_error', (err) => {
      console.error('Erro de conexão:', err)
      setError('Erro ao conectar com o servidor')
      setIsConnected(false)
    })

    // Cleanup
    return () => {
      socket.close()
    }
  }, [serverUrl])

  /**
   * Criar sala
   */
  const createRoom = (playerName, config) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('create-room', { playerName, config }, (response) => {
        if (response.success) {
          resolve(response.room)
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Entrar em sala
   */
  const joinRoom = (roomId, playerName) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('join-room', { roomId, playerName }, (response) => {
        if (response.success) {
          resolve(response.room)
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Sair da sala
   */
  const leaveRoom = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('leave-room', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Iniciar jogo
   */
  const startGame = (roomId, cardsData) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('start-game', { roomId, cardsData }, (response) => {
        if (response.success) {
          resolve(response.gameState)
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Carta correta
   */
  const cardCorrect = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('card-correct', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Carta errada
   */
  const cardWrong = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('card-wrong', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Finalizar turno
   */
  const endTurn = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('end-turn', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Iniciar turno
   */
  const startTurn = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('start-turn', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Pausar/Continuar
   */
  const togglePause = (roomId) => {
    return new Promise((resolve, reject) => {
      socketRef.current.emit('toggle-pause', { roomId }, (response) => {
        if (response.success) {
          resolve()
        } else {
          reject(new Error(response.error))
        }
      })
    })
  }

  /**
   * Atualizar timer
   */
  const updateTimer = (roomId, timeLeft) => {
    socketRef.current.emit('update-timer', { roomId, timeLeft })
  }

  /**
   * Registrar listener
   */
  const on = (event, callback) => {
    socketRef.current.on(event, callback)
  }

  /**
   * Remover listener
   */
  const off = (event, callback) => {
    socketRef.current.off(event, callback)
  }

  return {
    socket: socketRef.current,
    isConnected,
    error,
    createRoom,
    joinRoom,
    leaveRoom,
    startGame,
    cardCorrect,
    cardWrong,
    endTurn,
    startTurn,
    togglePause,
    updateTimer,
    on,
    off,
  }
}

