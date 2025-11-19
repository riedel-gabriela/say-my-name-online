import { useState, useEffect } from 'react'
import { useSocket } from './hooks/useSocket'
import RoomSelection from './components/RoomSelection'
import Lobby from './components/Lobby'
import GameMultiplayer from './components/GameMultiplayer'
import { CARDS_DATA } from './data/cardsData'
import { Alert, Container } from 'react-bootstrap'
import './App.css'

/**
 * Componente principal do modo multiplayer
 */
function AppMultiplayer() {
  const [gamePhase, setGamePhase] = useState('selection') // selection, lobby, playing
  const [room, setRoom] = useState(null)
  const [gameState, setGameState] = useState(null)
  const [error, setError] = useState('')
  const [isStarting, setIsStarting] = useState(false)

  const socket = useSocket()

  // Registrar listeners de eventos
  useEffect(() => {
    if (!socket.socket) return

    const handlePlayerJoined = ({ players }) => {
      setRoom((prev) => ({ ...prev, players }))
    }

    const handlePlayerLeft = ({ players }) => {
      setRoom((prev) => ({ ...prev, players }))
    }

    const handlePlayerDisconnected = ({ playerName }) => {
      console.log(`${playerName} desconectou`)
    }

    const handleGameStarted = ({ gameState: newGameState }) => {
      setGameState(newGameState)
      setGamePhase('playing')
    }

    socket.on('player-joined', handlePlayerJoined)
    socket.on('player-left', handlePlayerLeft)
    socket.on('player-disconnected', handlePlayerDisconnected)
    socket.on('game-started', handleGameStarted)

    return () => {
      socket.off('player-joined', handlePlayerJoined)
      socket.off('player-left', handlePlayerLeft)
      socket.off('player-disconnected', handlePlayerDisconnected)
      socket.off('game-started', handleGameStarted)
    }
  }, [socket])

  // Criar sala
  const handleCreateRoom = async (playerName, config) => {
    try {
      setError('')
      const newRoom = await socket.createRoom(playerName, config)
      setRoom(newRoom)
      setGamePhase('lobby')
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Entrar em sala
  const handleJoinRoom = async (roomId, playerName) => {
    try {
      setError('')
      const joinedRoom = await socket.joinRoom(roomId, playerName)
      setRoom(joinedRoom)
      setGamePhase('lobby')
      
      // Se o jogo já começou, entrar direto
      if (joinedRoom.gameState) {
        setGameState(joinedRoom.gameState)
        setGamePhase('playing')
      }
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Sair da sala
  const handleLeaveRoom = async () => {
    try {
      if (room) {
        await socket.leaveRoom(room.id)
      }
      setRoom(null)
      setGameState(null)
      setGamePhase('selection')
      setError('')
    } catch (err) {
      console.error('Erro ao sair da sala:', err)
      // Mesmo com erro, resetar estado local
      setRoom(null)
      setGameState(null)
      setGamePhase('selection')
    }
  }

  // Iniciar jogo
  const handleStartGame = async () => {
    try {
      setError('')
      setIsStarting(true)
      await socket.startGame(room.id, CARDS_DATA)
      // O gameState será atualizado via evento 'game-started'
    } catch (err) {
      setError(err.message)
      alert('Erro ao iniciar jogo: ' + err.message)
    } finally {
      setIsStarting(false)
    }
  }

  // Renderizar fase atual
  const renderPhase = () => {
    switch (gamePhase) {
      case 'selection':
        return (
          <RoomSelection
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            isConnected={socket.isConnected}
            connectionError={socket.error}
          />
        )

      case 'lobby':
        return (
          <Lobby
            room={room}
            playerId={socket.socket?.id}
            onStartGame={handleStartGame}
            onLeaveRoom={handleLeaveRoom}
            isStarting={isStarting}
          />
        )

      case 'playing':
        return (
          <GameMultiplayer
            room={room}
            gameState={gameState}
            playerId={socket.socket?.id}
            socket={socket.socket}
            onLeaveRoom={handleLeaveRoom}
          />
        )

      default:
        return <div>Estado inválido</div>
    }
  }

  return (
    <div className="app-container">
      {error && (
        <Container className="mt-3">
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        </Container>
      )}
      {renderPhase()}
    </div>
  )
}

export default AppMultiplayer

