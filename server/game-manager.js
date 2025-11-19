/**
 * Gerenciador de Lógica do Jogo
 * Responsável pela lógica do jogo, turnos, cartas, etc.
 */

class GameManager {
  /**
   * Inicializa um novo jogo
   */
  initializeGame(room, cardsData) {
    const shuffledCards = this.shuffleArray([...cardsData])
    
    return {
      cards: shuffledCards,
      currentCardIndex: 0,
      currentPlayerIndex: 0,
      currentTurn: 1,
      timeLeft: room.config.timePerTurn,
      isActive: true,
      isPaused: false,
      
      // Pontuação por jogador
      playerScores: room.players.map(player => ({
        playerId: player.id,
        playerName: player.name,
        score: 0,
        correctCount: 0,
        wrongCount: 0
      })),
      
      // Pontuação total
      totalScore: 0,
      totalCorrectCount: 0,
      totalWrongCount: 0,
      
      status: 'playing', // playing, paused, finished
      startedAt: Date.now()
    }
  }

  /**
   * Processa carta correta
   */
  handleCorrect(gameState) {
    if (!gameState.isActive || gameState.isPaused) {
      return { success: false, reason: 'Jogo não está ativo' }
    }

    // Remove carta da lista
    const newCards = [...gameState.cards]
    newCards.splice(gameState.currentCardIndex, 1)

    // Atualiza pontuação do jogador atual
    const currentPlayer = gameState.playerScores[gameState.currentPlayerIndex]
    currentPlayer.score += 1
    currentPlayer.correctCount += 1

    // Atualiza pontuação total
    gameState.totalScore += 1
    gameState.totalCorrectCount += 1

    // Ajusta índice da carta
    let newIndex = gameState.currentCardIndex
    if (newIndex >= newCards.length && newCards.length > 0) {
      newIndex = 0
    }

    return {
      success: true,
      cards: newCards,
      currentCardIndex: newIndex,
      playerScores: gameState.playerScores,
      totalScore: gameState.totalScore,
      totalCorrectCount: gameState.totalCorrectCount,
      gameFinished: newCards.length === 0
    }
  }

  /**
   * Processa carta errada
   */
  handleWrong(gameState) {
    if (!gameState.isActive || gameState.isPaused) {
      return { success: false, reason: 'Jogo não está ativo' }
    }

    // Move carta para o final da lista
    const newCards = [...gameState.cards]
    const currentCard = newCards[gameState.currentCardIndex]
    newCards.splice(gameState.currentCardIndex, 1)
    newCards.push(currentCard)

    // Atualiza pontuação do jogador atual
    const currentPlayer = gameState.playerScores[gameState.currentPlayerIndex]
    currentPlayer.wrongCount += 1

    // Atualiza pontuação total
    gameState.totalWrongCount += 1

    // Ajusta índice da carta
    let newIndex = gameState.currentCardIndex
    if (newIndex >= newCards.length && newCards.length > 0) {
      newIndex = 0
    }

    return {
      success: true,
      cards: newCards,
      currentCardIndex: newIndex,
      playerScores: gameState.playerScores,
      totalWrongCount: gameState.totalWrongCount
    }
  }

  /**
   * Finaliza turno atual e passa para próximo jogador
   */
  endTurn(gameState, room) {
    // Incrementa índice do jogador
    const nextPlayerIndex = (gameState.currentPlayerIndex + 1) % room.players.length
    
    // Incrementa turno se voltou para o primeiro jogador
    let nextTurn = gameState.currentTurn
    if (nextPlayerIndex === 0) {
      nextTurn += 1
    }

    return {
      currentPlayerIndex: nextPlayerIndex,
      currentTurn: nextTurn,
      timeLeft: room.config.timePerTurn,
      isPaused: true // Pausa entre turnos
    }
  }

  /**
   * Pausa ou continua o jogo
   */
  togglePause(gameState) {
    return {
      isPaused: !gameState.isPaused
    }
  }

  /**
   * Embaralha array
   */
  shuffleArray(array) {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  /**
   * Obtém carta atual
   */
  getCurrentCard(gameState) {
    if (gameState.cards.length === 0) {
      return null
    }
    return gameState.cards[gameState.currentCardIndex]
  }

  /**
   * Obtém jogador atual
   */
  getCurrentPlayer(gameState, room) {
    return room.players[gameState.currentPlayerIndex]
  }
}

export default GameManager

