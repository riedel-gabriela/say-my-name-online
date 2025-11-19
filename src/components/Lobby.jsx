import { Container, Row, Col, Card, Button, Badge, ListGroup, Alert } from 'react-bootstrap'

/**
 * Componente de lobby/sala de espera
 */
function Lobby({ room, playerId, onStartGame, onLeaveRoom, isStarting }) {
  const isHost = room.hostId === playerId
  const canStart = room.players.length >= 2

  const copyRoomId = () => {
    navigator.clipboard.writeText(room.id)
    alert(`Código da sala copiado: ${room.id}`)
  }

  return (
    <div className="lobby-container">
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="shadow">
              <Card.Header className="text-center bg-primary text-white py-1">
                <img 
                  src="/SMN_Logo.png" 
                  alt="Say My Name Logo" 
                  style={{ height: '240px', display: 'block', margin: '0 auto 8px' }}
                />
                <h2 className="mb-0">Sala: {room.id}</h2>
              </Card.Header>
              <Card.Body>
                {/* Código da sala */}
                <Card className="mb-4 bg-light">
                  <Card.Body className="text-center">
                    <h4>Compartilhe o código da sala:</h4>
                    <div className="d-flex justify-content-center align-items-center gap-3">
                      <h1 className="mb-0 text-primary fw-bold">{room.id}</h1>
                      <Button variant="outline-primary" size="sm" onClick={copyRoomId}>
                        Copiar
                      </Button>
                    </div>
                  </Card.Body>
                </Card>

                {/* Lista de jogadores */}
                <Card className="mb-4">
                  <Card.Header>
                    <h5 className="mb-0">
                      Jogadores ({room.players.length}/{room.config.maxPlayers})
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <ListGroup>
                      {room.players.map((player) => (
                        <ListGroup.Item
                          key={player.id}
                          className="d-flex justify-content-between align-items-center"
                        >
                          <div>
                            <strong>{player.name}</strong>
                            {player.id === playerId && (
                              <Badge bg="secondary" className="ms-2">
                                Você
                              </Badge>
                            )}
                          </div>
                          <div>
                            {player.isHost && (
                              <Badge bg="warning" text="dark">
                                Host
                              </Badge>
                            )}
                            {!player.isConnected && (
                              <Badge bg="danger" className="ms-2">
                                Desconectado
                              </Badge>
                            )}
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </Card.Body>
                </Card>

                {/* Configurações */}
                <Card className="mb-4">
                  <Card.Header>
                    <h5 className="mb-0">Configurações</h5>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <p className="mb-2">
                          <strong>Tempo por turno:</strong> {room.config.timePerTurn}s
                        </p>
                      </Col>
                      <Col md={6}>
                        <p className="mb-2">
                          <strong>Máximo de jogadores:</strong> {room.config.maxPlayers}
                        </p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {/* Alertas */}
                {!canStart && (
                  <Alert variant="info">
                    Aguardando pelo menos 2 jogadores para começar...
                  </Alert>
                )}

                {!isHost && (
                  <Alert variant="info">
                    Aguardando o host iniciar o jogo...
                  </Alert>
                )}

                {/* Botões */}
                <div className="d-flex gap-2 justify-content-center">
                  {isHost && (
                    <Button
                      variant="success"
                      size="lg"
                      onClick={onStartGame}
                      disabled={!canStart || isStarting}
                    >
                      {isStarting ? 'Iniciando...' : 'Iniciar Jogo'}
                    </Button>
                  )}
                  <Button variant="danger" size="lg" onClick={onLeaveRoom}>
                    Sair da Sala
                  </Button>
                </div>

                {/* Instruções */}
                <Card className="mt-4">
                  <Card.Header>
                    <h5 className="mb-0">Lembre-se das Regras!</h5>
                  </Card.Header>
                  <Card.Body>
                    <Alert variant="info" className="mb-3">
                      <strong>Partida Oficial:</strong> 3 rodadas com as mesmas cartas!
                    </Alert>
                    
                    <h6>Rodadas:</h6>
                    <ul className="mb-3">
                      <li><strong>1ª:</strong> Falar + atuar + cantar (chutes ilimitados)</li>
                      <li><strong>2ª:</strong> 1 palavra + atuar (1 chute por carta)</li>
                      <li><strong>3ª:</strong> Só mímica (chutes ilimitados)</li>
                    </ul>

                    <h6>Durante o jogo:</h6>
                    <ul className="mb-0">
                      <li>Cada turno: {room.config.timePerTurn} segundos</li>
                      <li>Apenas quem joga vê a carta</li>
                      <li>Acertou → carta sai da fila</li>
                      <li>Errou → carta vai para o final</li>
                      <li><strong>Nunca fale as palavras proibidas!</strong></li>
                    </ul>
                  </Card.Body>
                </Card>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Lobby

