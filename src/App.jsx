import { useState, useEffect, useCallback, useRef } from 'react'
import { Container, Row, Col, Card, Button, Badge, Form } from 'react-bootstrap'
import { CARDS_DATA } from './data/cardsData'
import './App.css'

function App() {
  const [cards, setCards] = useState([])
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [totalCorrectCount, setTotalCorrectCount] = useState(0)
  const [totalWrongCount, setTotalWrongCount] = useState(0)
  const [currentTurn, setCurrentTurn] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [configuredTime, setConfiguredTime] = useState(60)
  const [isGameActive, setIsGameActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [cardDisplay, setCardDisplay] = useState('Clique em "Iniciar Jogo" para começar')
  const [startButtonText, setStartButtonText] = useState('Iniciar Jogo')

  // Refs para evitar problemas de dependências
  const gameStateRef = useRef({
    cards,
    currentCardIndex,
    score,
    totalScore,
    correctCount,
    wrongCount,
    totalCorrectCount,
    totalWrongCount,
    currentTurn,
    configuredTime,
    isGameActive,
    isPaused
  })

  // Atualizar ref quando state mudar
  useEffect(() => {
    gameStateRef.current = {
      cards,
      currentCardIndex,
      score,
      totalScore,
      correctCount,
      wrongCount,
      totalCorrectCount,
      totalWrongCount,
      currentTurn,
      configuredTime,
      isGameActive,
      isPaused
    }
  }, [cards, currentCardIndex, score, totalScore, correctCount, wrongCount, totalCorrectCount, totalWrongCount, currentTurn, configuredTime, isGameActive, isPaused])

  // Função para embaralhar array
  const shuffleArray = (array) => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  // Mostrar carta atual
  const showCurrentCard = useCallback(() => {
    const state = gameStateRef.current
    if (state.cards.length === 0) {
      setCardDisplay(
        <>
          <strong>JOGO FINALIZADO!</strong><br />
          <strong>🎉 TODAS AS CARTAS FORAM ACERTADAS! 🎉</strong><br /><br />
          <strong>Completado em {state.currentTurn} turnos de {state.configuredTime}s</strong><br />
          <strong>PONTUAÇÃO FINAL: {state.totalScore} pontos</strong><br />
          Total de acertos: {state.totalCorrectCount}<br />
          Total de erros: {state.totalWrongCount}
        </>
      )
      return true // Indica que o jogo terminou
    }

    const currentCard = state.cards[state.currentCardIndex]
    if (currentCard) {
      setCardDisplay(
        <>
          <div className="card-name">
            <div className="name-pt">{currentCard.name}</div>
            <div className="name-es">{currentCard.nameEs || currentCard.name}</div>
          </div>
          <div className="forbidden-words">
            <div className="forbidden-pt">🇧🇷 Palavras proibidas: {currentCard.forbidden}</div>
            <div className="forbidden-es">🇦🇷 Palabras prohibidas: {currentCard.forbiddenEs || currentCard.forbidden}</div>
          </div>
        </>
      )
    }
    return false
  }, [])

  // Finalizar jogo
  const endGame = useCallback(() => {
    const state = gameStateRef.current
    setIsGameActive(false)

    setTotalScore((prev) => prev + state.score)
    setTotalCorrectCount((prev) => prev + state.correctCount)
    setTotalWrongCount((prev) => prev + state.wrongCount)

    if (state.cards.length > 0) {
      setCardDisplay(
        <>
          <strong>TURNO {state.currentTurn} FINALIZADO!</strong><br />
          <strong>Tempo de {state.configuredTime}s esgotado</strong><br /><br />
          Pontos neste turno: {state.score}<br />
          Cartas acertadas: {state.correctCount}<br />
          Cartas erradas: {state.wrongCount}<br /><br />
          <strong>Total acumulado: {state.totalScore + state.score} pontos</strong><br />
          <strong>Restam {state.cards.length} cartas</strong><br /><br />
          Próximo jogador clique para iniciar turno {state.currentTurn + 1}
        </>
      )
      setStartButtonText(`Próximo Jogador (Turno ${state.currentTurn + 1})`)
    } else {
      setCardDisplay(
        <>
          <strong>JOGO FINALIZADO!</strong><br />
          <strong>🎉 TODAS AS CARTAS FORAM ACERTADAS! 🎉</strong><br /><br />
          <strong>Completado em {state.currentTurn} turnos de {state.configuredTime}s</strong><br />
          <strong>PONTUAÇÃO FINAL: {state.totalScore + state.score} pontos</strong><br />
          Total de acertos: {state.totalCorrectCount + state.correctCount}<br />
          Total de erros: {state.totalWrongCount + state.wrongCount}
        </>
      )
      setStartButtonText('Novo Jogo')
    }

    setScore(0)
    setCorrectCount(0)
    setWrongCount(0)
  }, [])

  // Timer
  useEffect(() => {
    if (isGameActive && !isPaused && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            endGame()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isGameActive, isPaused, timeLeft, endGame])

  // Acertou
  const handleCorrect = useCallback(() => {
    const state = gameStateRef.current
    if (!state.isGameActive || state.isPaused) return

    setCards((prevCards) => {
      const newCards = [...prevCards]
      newCards.splice(state.currentCardIndex, 1)
      return newCards
    })

    setScore((prev) => prev + 1)
    setCorrectCount((prev) => prev + 1)

    // Ajustar índice após remover carta
    setCurrentCardIndex((prev) => {
      if (prev >= state.cards.length - 1) {
        return 0
      }
      return prev
    })
  }, [])

  // Errou
  const handleWrong = useCallback(() => {
    const state = gameStateRef.current
    if (!state.isGameActive || state.isPaused) return

    setCards((prevCards) => {
      const newCards = [...prevCards]
      const currentCard = newCards[state.currentCardIndex]
      newCards.splice(state.currentCardIndex, 1)
      newCards.push(currentCard)
      return newCards
    })

    setWrongCount((prev) => prev + 1)

    // Ajustar índice após mover carta
    setCurrentCardIndex((prev) => {
      if (prev >= state.cards.length - 1) {
        return 0
      }
      return prev
    })
  }, [])

  // Atalhos de teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      const state = gameStateRef.current
      if (!state.isGameActive || state.isPaused) return

      switch (e.key) {
        case 'ArrowRight':
        case 'Enter':
          handleCorrect()
          break
        case 'ArrowLeft':
        case ' ':
          e.preventDefault()
          handleWrong()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleCorrect, handleWrong])

  // Atualizar carta quando mudar
  useEffect(() => {
    if (isGameActive && cards.length > 0 && currentCardIndex < cards.length && !isPaused) {
      const gameEnded = showCurrentCard()
      if (gameEnded) {
        endGame()
      }
    } else if (isGameActive && cards.length === 0) {
      const gameEnded = showCurrentCard()
      if (gameEnded) {
        endGame()
      }
    }
  }, [cards, currentCardIndex, isGameActive, isPaused, showCurrentCard, endGame])

  // Iniciar jogo
  const startGame = () => {
    setIsGameActive(true)
    setIsPaused(false)
    setTimeLeft(configuredTime)

    if (cards.length === 0 || startButtonText === 'Novo Jogo') {
      const shuffledCards = shuffleArray(CARDS_DATA)
      setCards(shuffledCards)
      setCurrentCardIndex(0)
      setScore(0)
      setCorrectCount(0)
      setWrongCount(0)
      setTotalScore(0)
      setTotalCorrectCount(0)
      setTotalWrongCount(0)
      setCurrentTurn(1)
    } else {
      setCurrentTurn((prev) => prev + 1)
    }

    setStartButtonText('Iniciar Jogo')
  }

  // Mostrar carta quando o jogo iniciar
  useEffect(() => {
    if (isGameActive && cards.length > 0 && !isPaused) {
      showCurrentCard()
    }
  }, [isGameActive, cards.length, isPaused, showCurrentCard])

  // Pausar/Continuar
  const togglePause = () => {
    setIsPaused((prev) => {
      const newPaused = !prev
      if (newPaused) {
        setCardDisplay('JOGO PAUSADO')
      } else {
        showCurrentCard()
      }
      return newPaused
    })
  }

  // Reiniciar jogo
  const resetGame = () => {
    setIsGameActive(false)
    setIsPaused(false)
    setCards([])
    setCurrentCardIndex(0)
    setScore(0)
    setTotalScore(0)
    setCorrectCount(0)
    setWrongCount(0)
    setTotalCorrectCount(0)
    setTotalWrongCount(0)
    setCurrentTurn(0)
    setTimeLeft(configuredTime)
    setCardDisplay('Clique em "Iniciar Jogo" para começar')
    setStartButtonText('Iniciar Jogo')
  }

  // Atualizar tempo configurado
  const handleTimeChange = (e) => {
    const newTime = parseInt(e.target.value)
    if (newTime >= 10 && newTime <= 300) {
      setConfiguredTime(newTime)
      if (!isGameActive) {
        setTimeLeft(newTime)
      }
    }
  }

  return (
    <div className="app-container">
      <Container className="mt-4">
        <Row>
          <Col>
            <Card className="mb-4 shadow">
              <Card.Header className="text-center bg-primary text-white py-1">
                <img 
                  src="/SMN_Logo.png" 
                  alt="Say My Name Logo" 
                  style={{ height: '260px', display: 'block', margin: '0 auto' }}
                />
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
                      <div>Turno: {currentTurn}</div>
                    </Badge>
                  </Col>
                  <Col xs={6} md={3}>
                    <Badge bg="success" className="w-100 p-2">
                      <div>Pontos: {score} | Total: {totalScore}</div>
                    </Badge>
                  </Col>
                  <Col xs={6} md={3}>
                    <Badge bg="warning" className="w-100 p-2 text-dark">
                      <div>Cartas: {cards.length}</div>
                    </Badge>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <Card className="mb-4 shadow">
              <Card.Body>
                <div className="game-card">
                  <div className="card-content">
                    {typeof cardDisplay === 'string' ? (
                      <p>{cardDisplay}</p>
                    ) : (
                      cardDisplay
                    )}
                  </div>
                </div>

                <div className="controls-section mt-4">
                  <Form.Group className="mb-3">
                    <Form.Label>Tempo da rodada:</Form.Label>
                    <Form.Control
                      type="number"
                      min="10"
                      max="300"
                      step="10"
                      value={configuredTime}
                      onChange={handleTimeChange}
                      disabled={isGameActive}
                    />
                    <Form.Text className="text-muted">segundos</Form.Text>
                  </Form.Group>

                  <div className="d-flex flex-wrap gap-2 justify-content-center">
                    <Button
                      variant="primary"
                      onClick={startGame}
                      disabled={isGameActive}
                    >
                      {startButtonText}
                    </Button>
                    <Button
                      variant="success"
                      onClick={handleCorrect}
                      disabled={!isGameActive || isPaused}
                    >
                      ✓ Acertou
                    </Button>
                    <Button
                      variant="danger"
                      onClick={handleWrong}
                      disabled={!isGameActive || isPaused}
                    >
                      ✗ Errou
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={togglePause}
                      disabled={!isGameActive}
                    >
                      {isPaused ? 'Continuar' : 'Pausar'}
                    </Button>
                    <Button variant="outline-secondary" onClick={resetGame}>
                      Reiniciar
                    </Button>
                  </div>
                </div>

                <Row className="mt-4">
                  <Col md={6}>
                    <Card className="text-center">
                      <Card.Body>
                        <Card.Title>Cartas Acertadas</Card.Title>
                        <h2>{correctCount}</h2>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6}>
                    <Card className="text-center">
                      <Card.Body>
                        <Card.Title>Cartas Erradas</Card.Title>
                        <h2>{wrongCount}</h2>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="shadow">
              <Card.Header>
                <Card.Title>Como Jogar / Cómo Jugar:</Card.Title>
              </Card.Header>
              <Card.Body>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <strong>🇧🇷🇦🇷 Jogo bilíngue para brasileiros e argentinos</strong>
                  </li>
                  <li className="mb-2">
                    <strong>Cada TURNO dura o tempo configurado (padrão: 60 segundos)</strong>
                  </li>
                  <li className="mb-2">
                    Durante o turno, mostre as cartas para o jogador atual
                  </li>
                  <li className="mb-2">
                    Se acertar: clique "✓ Acertou" - carta sai da fila
                  </li>
                  <li className="mb-2">
                    Se errar: clique "✗ Errou" - carta vai para o final da fila
                  </li>
                  <li className="mb-2">
                    Quando o tempo acabar, passa para o próximo jogador
                  </li>
                  <li className="mb-2">
                    O jogo continua até todas as cartas serem acertadas
                  </li>
                  <li className="mb-2">
                    Pontos são acumulados entre todos os turnos
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default App
