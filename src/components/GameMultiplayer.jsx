import { useState, useEffect, useCallback, useRef } from 'react'
import { Container, Row, Col, Card, Button, Badge, Alert, ListGroup } from 'react-bootstrap'

/**
 * Componente do jogo multiplayer
 */
function GameMultiplayer({ 
  room, 
  gameState: initialGameState,
  playerId, 
  socket,
  onLeaveRoom 
}) {
  const [gameState, setGameState] = useState(initialGameState)
  const [cardDisplay, setCardDisplay] = useState('Preparando jogo...')
  const [timeLeft, setTimeLeft] = useState(0)
  const timerRef = useRef(null)
  const isHost = room.hostId === playerId

  // Atualizar gameState quando receber updates
  useEffect(() => {
    const handleGameUpdated = ({ gameState: newState }) => {
      setGameState(newState)
    }

    const handleTurnEnded = ({ gameState: newState }) => {
      setGameState(newState)
    }

    const handleTurnStarted = ({ gameState: newState }) => {
      setGameState(newState)
    }

    const handleGamePaused = ({ isPaused }) => {
      setGameState((prev) => ({ ...prev, isPaused }))
    }

    const handleTimerUpdated = ({ timeLeft: newTimeLeft }) => {
      setTimeLeft(newTimeLeft)
    }

    socket.on('game-updated', handleGameUpdated)
    socket.on('turn-ended', handleTurnEnded)
    socket.on('turn-started', handleTurnStarted)
    socket.on('game-paused', handleGamePaused)
    socket.on('timer-updated', handleTimerUpdated)

    return () => {
      socket.off('game-updated', handleGameUpdated)
      socket.off('turn-ended', handleTurnEnded)
      socket.off('turn-started', handleTurnStarted)
      socket.off('game-paused', handleGamePaused)
      socket.off('timer-updated', handleTimerUpdated)
    }
  }, [socket])

  // Atualizar timeLeft do gameState
  useEffect(() => {
    if (gameState) {
      setTimeLeft(gameState.timeLeft)
    }
  }, [gameState])

  // Timer (apenas host controla)
  useEffect(() => {
    if (!isHost || !gameState) return

    if (gameState.isActive && !gameState.isPaused && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 1
          socket.emit('update-timer', { roomId: room.id, timeLeft: newTime })
          
          if (newTime <= 0) {
            handleEndTurn()
            return 0
          }
          
          return newTime
        })
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isHost, gameState?.isActive, gameState?.isPaused, timeLeft, room.id, socket])

  // Mostrar carta atual
  const showCurrentCard = useCallback(() => {
    if (!gameState) return

    if (gameState.status === 'finished' || gameState.cards.length === 0) {
      setCardDisplay(
        <>
          <strong>JOGO FINALIZADO!</strong><br />
          <strong>🎉 TODAS AS CARTAS FORAM ACERTADAS! 🎉</strong><br /><br />
          <strong>Completado em {gameState.currentTurn} turnos</strong><br />
          <strong>PONTUAÇÃO FINAL: {gameState.totalScore} pontos</strong><br />
          Total de acertos: {gameState.totalCorrectCount}<br />
          Total de erros: {gameState.totalWrongCount}
        </>
      )
      return
    }

    if (gameState.isPaused) {
      const currentPlayer = room.players[gameState.currentPlayerIndex]
      setCardDisplay(
        <>
          <strong>TURNO {gameState.currentTurn}</strong><br /><br />
          <strong>Vez de: {currentPlayer?.name}</strong><br /><br />
          {currentPlayer?.id === playerId ? (
            <Button variant="success" size="lg" onClick={handleStartTurn}>
              Iniciar Meu Turno
            </Button>
          ) : (
            'Aguardando jogador iniciar...'
          )}
        </>
      )
      return
    }

    const currentCard = gameState.cards[gameState.currentCardIndex]
    const currentPlayer = room.players[gameState.currentPlayerIndex]
    const isMyTurn = currentPlayer?.id === playerId

    if (currentCard) {
      if (isMyTurn) {
        // Mostrar carta para o jogador da vez
        setCardDisplay(
          <>
            <Badge bg="success" className="mb-3">SEU TURNO!</Badge>
            <div className="card-name">
              <div className="name-pt">{currentCard.name}</div>
              <div className="name-es">{currentCard.nameEs || currentCard.name}</div>
            </div>
            <div className="forbidden-words">
              <div className="forbidden-pt">Palavras proibidas: {currentCard.forbidden}</div>
              <div className="forbidden-es">Palabras prohibidas: {currentCard.forbiddenEs || currentCard.forbidden}</div>
            </div>
          </>
        )
      } else {
        // Outros jogadores não veem a carta
        setCardDisplay(
          <>
            <h3>Vez de: <Badge bg="primary">{currentPlayer?.name}</Badge></h3>
            <br />
            <h4>Tente adivinhar a palavra!</h4>
            <p>Aguarde {currentPlayer?.name} dar as dicas...</p>
          </>
        )
      }
    }
  }, [gameState, room.players, playerId])

  useEffect(() => {
    showCurrentCard()
  }, [showCurrentCard])

  // Handlers
  const handleCorrect = async () => {
    try {
      await socket.emit('card-correct', { roomId: room.id }, (response) => {
        if (!response.success) {
          alert('Erro: ' + response.error)
        }
      })
    } catch (error) {
      console.error('Erro ao marcar como correto:', error)
    }
  }

  const handleWrong = async () => {
    try {
      await socket.emit('card-wrong', { roomId: room.id }, (response) => {
        if (!response.success) {
          alert('Erro: ' + response.error)
        }
      })
    } catch (error) {
      console.error('Erro ao marcar como errado:', error)
    }
  }

  const handleEndTurn = async () => {
    try {
      await socket.emit('end-turn', { roomId: room.id }, (response) => {
        if (!response.success) {
          alert('Erro: ' + response.error)
        }
      })
    } catch (error) {
      console.error('Erro ao finalizar turno:', error)
    }
  }

  const handleStartTurn = async () => {
    try {
      await socket.emit('start-turn', { roomId: room.id }, (response) => {
        if (!response.success) {
          alert('Erro: ' + response.error)
        }
      })
    } catch (error) {
      console.error('Erro ao iniciar turno:', error)
    }
  }

  const handleTogglePause = async () => {
    try {
      await socket.emit('toggle-pause', { roomId: room.id }, (response) => {
        if (!response.success) {
          alert('Erro: ' + response.error)
        }
      })
    } catch (error) {
      console.error('Erro ao pausar:', error)
    }
  }

  if (!gameState) {
    return <div>Carregando jogo...</div>
  }

  const currentPlayer = room.players[gameState.currentPlayerIndex]
  const isMyTurn = currentPlayer?.id === playerId
  const myScore = gameState.playerScores.find(p => p.playerId === playerId)

  return (
    <div className="game-multiplayer-container">
      <Container className="mt-4">
        {/* Header com informações */}
        <Row>
          <Col>
            <Card className="mb-4 shadow">
              <Card.Header className="text-center bg-primary text-white py-1">
                <img 
                  src="/SMN_Logo.png" 
                  alt="Say My Name Logo" 
                  style={{ height: '150px', display: 'block', margin: '0 auto 6px' }}
                />
                <h4 className="mb-0" style={{ fontSize: '1.1rem' }}>Sala: {room.id}</h4>
              </Card.Header>
              <Card.Body>
                <Row className="g-3 mb-3">
                  <Col xs={6} md={3}>
                    <Badge bg="danger" className="w-100 p-2">
                      <div>Tempo: {timeLeft}s</div>
                    </Badge>
                  </Col>
                  <Col xs={6} md={3}>
                    <Badge bg="info" className="w-100 p-2">
                      <div>Turno: {gameState.currentTurn}</div>
                    </Badge>
                  </Col>
                  <Col xs={6} md={3}>
                    <Badge bg="success" className="w-100 p-2">
                      <div>Total: {gameState.totalScore}</div>
                    </Badge>
                  </Col>
                  <Col xs={6} md={3}>
                    <Badge bg="warning" className="w-100 p-2 text-dark">
                      <div>Cartas: {gameState.cards.length}</div>
                    </Badge>
                  </Col>
                </Row>

                {isMyTurn && gameState.isActive && !gameState.isPaused && (
                  <Alert variant="success" className="mb-0 text-center">
                    <strong>É SEU TURNO! Mostre as cartas para os outros jogadores!</strong>
                  </Alert>
                )}

                {!isMyTurn && gameState.isActive && !gameState.isPaused && (
                  <Alert variant="info" className="mb-0 text-center">
                    <strong>Vez de: {currentPlayer?.name}</strong>
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          {/* Área do jogo */}
          <Col lg={8}>
            <Card className="mb-4 shadow">
              <Card.Body>
                {/* Carta */}
                <div className="game-card">
                  <div className="card-content">
                    {typeof cardDisplay === 'string' ? (
                      <p>{cardDisplay}</p>
                    ) : (
                      cardDisplay
                    )}
                  </div>
                </div>

                {/* Controles */}
                <div className="controls-section mt-4">
                  <div className="d-flex flex-wrap gap-2 justify-content-center">
                    <Button
                      variant="success"
                      onClick={handleCorrect}
                      disabled={!gameState.isActive || gameState.isPaused || !isMyTurn}
                      size="lg"
                    >
                      ✓ Acertou
                    </Button>
                    <Button
                      variant="danger"
                      onClick={handleWrong}
                      disabled={!gameState.isActive || gameState.isPaused || !isMyTurn}
                      size="lg"
                    >
                      ✗ Errou
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleTogglePause}
                      disabled={!gameState.isActive || gameState.status === 'finished'}
                    >
                      {gameState.isPaused ? 'Continuar' : 'Pausar'}
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      onClick={onLeaveRoom}
                    >
                      Sair
                    </Button>
                  </div>
                </div>

                {/* Minha pontuação */}
                {myScore && (
                  <Row className="mt-4">
                    <Col>
                      <Card className="bg-light">
                        <Card.Body>
                          <h5>Minha Pontuação</h5>
                          <Row>
                            <Col xs={4}>
                              <strong>Pontos:</strong> {myScore.score}
                            </Col>
                            <Col xs={4}>
                              <strong>Acertos:</strong> {myScore.correctCount}
                            </Col>
                            <Col xs={4}>
                              <strong>Erros:</strong> {myScore.wrongCount}
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Placar e jogadores */}
          <Col lg={4}>
            <Card className="shadow mb-3">
              <Card.Header>
                <h5 className="mb-0">Placar</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup>
                  {gameState.playerScores.map((playerScore, index) => (
                    <ListGroup.Item
                      key={playerScore.playerId}
                      className={playerScore.playerId === playerId ? 'bg-light' : ''}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{playerScore.playerName}</strong>
                          {gameState.currentPlayerIndex === index && (
                            <Badge bg="primary" className="ms-2">
                              Jogando
                            </Badge>
                          )}
                          {playerScore.playerId === playerId && (
                            <Badge bg="secondary" className="ms-2">
                              Você
                            </Badge>
                          )}
                        </div>
                        <Badge bg="success">{playerScore.score} pts</Badge>
                      </div>
                      <small className="text-muted">
                        ✓ {playerScore.correctCount} | ✗ {playerScore.wrongCount}
                      </small>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>

            <Card className="shadow">
              <Card.Header>
                <h5 className="mb-0">Estatísticas</h5>
              </Card.Header>
              <Card.Body>
                <p><strong>Total de pontos:</strong> {gameState.totalScore}</p>
                <p><strong>Total de acertos:</strong> {gameState.totalCorrectCount}</p>
                <p><strong>Total de erros:</strong> {gameState.totalWrongCount}</p>
                <p className="mb-0"><strong>Cartas restantes:</strong> {gameState.cards.length}</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default GameMultiplayer

