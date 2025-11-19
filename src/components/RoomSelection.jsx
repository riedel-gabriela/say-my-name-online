import { useState } from 'react'
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap'

/**
 * Componente para criar ou entrar em uma sala
 */
function RoomSelection({ onCreateRoom, onJoinRoom, isConnected, connectionError }) {
  const [playerName, setPlayerName] = useState('')
  const [roomId, setRoomId] = useState('')
  const [timePerTurn, setTimePerTurn] = useState(60)
  const [error, setError] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [isJoining, setIsJoining] = useState(false)

  const handleCreateRoom = async (e) => {
    e.preventDefault()
    setError('')

    if (!playerName.trim()) {
      setError('Digite seu nome')
      return
    }

    setIsCreating(true)
    try {
      await onCreateRoom(playerName.trim(), { timePerTurn })
    } catch (err) {
      setError(err.message)
    } finally {
      setIsCreating(false)
    }
  }

  const handleJoinRoom = async (e) => {
    e.preventDefault()
    setError('')

    if (!playerName.trim()) {
      setError('Digite seu nome')
      return
    }

    if (!roomId.trim()) {
      setError('Digite o código da sala')
      return
    }

    setIsJoining(true)
    try {
      await onJoinRoom(roomId.trim().toUpperCase(), playerName.trim())
    } catch (err) {
      setError(err.message)
    } finally {
      setIsJoining(false)
    }
  }

  return (
    <div className="room-selection-container">
      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="shadow">
              <Card.Header className="text-center bg-primary text-white py-1">
                <img 
                  src="/SMN_Logo.png" 
                  alt="Say My Name Logo" 
                  style={{ height: '280px', display: 'block', margin: '0 auto' }}
                />
              </Card.Header>
              <Card.Body>
                {connectionError && (
                  <Alert variant="danger">
                    {connectionError}
                  </Alert>
                )}

                {!isConnected && (
                  <Alert variant="warning">
                    Conectando ao servidor...
                  </Alert>
                )}

                {error && (
                  <Alert variant="danger" dismissible onClose={() => setError('')}>
                    {error}
                  </Alert>
                )}

                <Row>
                  <Col md={6} className="mb-4 mb-md-0">
                    <Card className="h-100 shadow-sm">
                      <Card.Header className="bg-turquoise text-white">
                        <h5 className="mb-0">Criar Nova Sala</h5>
                      </Card.Header>
                      <Card.Body>
                        <Form onSubmit={handleCreateRoom}>
                          <Form.Group className="mb-3">
                            <Form.Label>Seu Nome</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Digite seu nome"
                              value={playerName}
                              onChange={(e) => setPlayerName(e.target.value)}
                              maxLength={20}
                              required
                            />
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label>Tempo por Turno</Form.Label>
                            <Form.Control
                              type="number"
                              min="10"
                              max="300"
                              step="10"
                              value={timePerTurn}
                              onChange={(e) => setTimePerTurn(parseInt(e.target.value))}
                            />
                            <Form.Text className="text-muted">
                              segundos (entre 10 e 300)
                            </Form.Text>
                          </Form.Group>

                          <Button
                            type="submit"
                            className="w-100 btn-turquoise"
                            disabled={!isConnected || isCreating}
                          >
                            {isCreating ? 'Criando...' : 'Criar Sala'}
                          </Button>
                        </Form>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={6}>
                    <Card className="h-100 shadow-sm">
                      <Card.Header className="bg-magenta text-white">
                        <h5 className="mb-0">Entrar em Sala</h5>
                      </Card.Header>
                      <Card.Body>
                        <Form onSubmit={handleJoinRoom}>
                          <Form.Group className="mb-3">
                            <Form.Label>Seu Nome</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Digite seu nome"
                              value={playerName}
                              onChange={(e) => setPlayerName(e.target.value)}
                              maxLength={20}
                              required
                            />
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label>Código da Sala</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Ex: ABC123"
                              value={roomId}
                              onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                              maxLength={6}
                              style={{ textTransform: 'uppercase' }}
                              required
                            />
                            <Form.Text className="text-muted">
                              Digite o código compartilhado pelo host
                            </Form.Text>
                          </Form.Group>

                          <Button
                            type="submit"
                            className="w-100 btn-magenta"
                            disabled={!isConnected || isJoining}
                          >
                            {isJoining ? 'Entrando...' : 'Entrar na Sala'}
                          </Button>
                        </Form>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row className="mt-4">
                  <Col>
                    <Card>
                      <Card.Header>
                        <h5 className="mb-0">Regras do Jogo</h5>
                      </Card.Header>
                      <Card.Body>
                        <p className="mb-3"><em>"Um jogo de mímica com poucas palavras pra quem acha que sabe muito"</em></p>
                        
                        <h6>Partida Oficial (3 Rodadas):</h6>
                        <ul className="mb-3">
                          <li><strong>Rodada 1:</strong> Pode falar, atuar, cantar. Chutes ilimitados</li>
                          <li><strong>Rodada 2:</strong> Uma palavra apenas + atuar. Um chute por carta</li>
                          <li><strong>Rodada 3:</strong> Só mímica! Chutes ilimitados</li>
                          <li><strong>Mesmas cartas</strong> nas 3 rodadas - memória ajuda!</li>
                        </ul>

                        <h6>Configuração:</h6>
                        <ul className="mb-3">
                          <li><strong>4 a 12 jogadores</strong> (ideal: 6-10)</li>
                          <li><strong>5 cartas por jogador</strong></li>
                          <li><strong>Nunca fale as palavras proibidas!</strong></li>
                          <li>Timer configurável por turno</li>
                        </ul>

                        <h6>Como Vencer:</h6>
                        <ul className="mb-0">
                          <li>Divida em 2 times</li>
                          <li>Conte cartas acertadas ao final de cada rodada</li>
                          <li>Time com maior soma das 3 rodadas vence!</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default RoomSelection

