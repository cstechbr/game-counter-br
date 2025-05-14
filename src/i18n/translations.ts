import { Language } from "@/types/tournament";




interface TranslationKeys {
  app: {
    name: string;
    description: string;
  };
  tournament: {
    title: string;
    new: string;
    load: string;
    name: string;
    game: string;
    createTournament: string;
    players: string;
    matches: string;
    stats: string;
    share: string;
    randomize: string;
    addPlayer: string;
    playerName: string;
    addMatch: string;
    player1: string;
    player2: string;
    winner: string;
    loser: string;
    score: string;
    selectPlayer: string;
    noPlayers: string;
    noMatches: string;
    confirmDelete: string;
    cancel: string;
    delete: string;
    save: string;
    update: string;
    standings: string;
    wins: string;
    losses: string;
    winRate: string;
    actions: string;
    shareTitle: string;
    shareText: string;
    select: string;
    noTournaments: string;
    createNew: string;
  };
  dice: {
    title: string;
    roll: string;
    history: string;
    stats: string;
    clearHistory: string;
    noHistory: string;
    rolls: string;
    average: string;
    maxRoll: string;
  };
  magic: {
    title: string;
    playerSettings: string;
    playerName: string;
    playerColor: string;
    removePlayer: string;
    addPlayer: string;
    resetLife: string;
    confirmReset: string;
    resetConfirmMessage: string;
    startingLife: string;
    reset: string;
    backToHome: string;
  };
}

const translations: Record<Language, TranslationKeys> = {
  'pt-BR': {
    app: {
      name: 'GameCounter BR',
      description: 'Ferramenta para gamers que facilita o acompanhamento de dados de jogos.'
    },
    tournament: {
      title: 'Torneios',
      new: 'Novo Torneio',
      load: 'Carregar Torneio',
      name: 'Nome do Torneio',
      game: 'Jogo',
      createTournament: 'Criar Torneio',
      players: 'Jogadores',
      matches: 'Partidas',
      stats: 'Estatísticas',
      share: 'Compartilhar',
      randomize: 'Randomizar',
      addPlayer: 'Adicionar Jogador',
      playerName: 'Nome do Jogador',
      addMatch: 'Adicionar Partida',
      player1: 'Jogador 1',
      player2: 'Jogador 2',
      winner: 'Vencedor',
      loser: 'Perdedor',
      score: 'Placar',
      selectPlayer: 'Selecionar Jogador',
      noPlayers: 'Nenhum jogador adicionado',
      noMatches: 'Nenhuma partida registrada',
      confirmDelete: 'Tem certeza que deseja excluir?',
      cancel: 'Cancelar',
      delete: 'Excluir',
      save: 'Salvar',
      update: 'Atualizar',
      standings: 'Classificação',
      wins: 'Vitórias',
      losses: 'Derrotas',
      winRate: 'Taxa de Vitória',
      actions: 'Ações',
      shareTitle: 'Resultado do Torneio',
      shareText: 'Confira o resultado do torneio',
      select: 'Selecionar',
      noTournaments: 'Nenhum torneio encontrado',
      createNew: 'Criar Novo'
    },
    dice: {
      title: 'Dados de RPG',
      roll: 'Rolar Dado',
      history: 'Histórico',
      stats: 'Estatísticas',
      clearHistory: 'Limpar Histórico',
      noHistory: 'Nenhum histórico de rolagem',
      rolls: 'rolagens',
      average: 'Média',
      maxRoll: 'Máximo'
    },
    magic: {
      title: 'Magic Counter',
      playerSettings: 'Configurações do Jogador',
      playerName: 'Nome do Jogador',
      playerColor: 'Cor do Jogador',
      removePlayer: 'Remover Jogador',
      addPlayer: 'Adicionar Jogador',
      resetLife: 'Reiniciar Vida',
      confirmReset: 'Confirmar Reinicialização',
      resetConfirmMessage: 'Tem certeza que deseja reiniciar a vida de todos os jogadores?',
      startingLife: 'Vida Inicial',
      reset: 'Reiniciar',
      backToHome: 'Voltar ao Início'
    }
  },
  'en-US': {
    app: {
      name: 'GameCounter BR',
      description: 'A tool for gamers that makes it easy to track game data.'
    },
    tournament: {
      title: 'Tournaments',
      new: 'New Tournament',
      load: 'Load Tournament',
      name: 'Tournament Name',
      game: 'Game',
      createTournament: 'Create Tournament',
      players: 'Players',
      matches: 'Matches',
      stats: 'Statistics',
      share: 'Share',
      randomize: 'Randomize',
      addPlayer: 'Add Player',
      playerName: 'Player Name',
      addMatch: 'Add Match',
      player1: 'Player 1',
      player2: 'Player 2',
      winner: 'Winner',
      loser: 'Loser',
      score: 'Score',
      selectPlayer: 'Select Player',
      noPlayers: 'No players added',
      noMatches: 'No matches registered',
      confirmDelete: 'Are you sure you want to delete?',
      cancel: 'Cancel',
      delete: 'Delete',
      save: 'Save',
      update: 'Update',
      standings: 'Standings',
      wins: 'Wins',
      losses: 'Losses',
      winRate: 'Win Rate',
      actions: 'Actions',
      shareTitle: 'Tournament Results',
      shareText: 'Check out the tournament results',
      select: 'Select',
      noTournaments: 'No tournaments found',
      createNew: 'Create New'
    },
    dice: {
      title: 'RPG Dice',
      roll: 'Roll Dice',
      history: 'History',
      stats: 'Statistics',
      clearHistory: 'Clear History',
      noHistory: 'No roll history',
      rolls: 'rolls',
      average: 'Average',
      maxRoll: 'Max Roll'
    },
    magic: {
      title: 'Magic Counter',
      playerSettings: 'Player Settings',
      playerName: 'Player Name',
      playerColor: 'Player Color',
      removePlayer: 'Remove Player',
      addPlayer: 'Add Player',
      resetLife: 'Reset Life',
      confirmReset: 'Confirm Reset',
      resetConfirmMessage: 'Are you sure you want to reset all players\' life totals?',
      startingLife: 'Starting Life',
      reset: 'Reset',
      backToHome: 'Back to Home'
    }
  },
  'es-ES': {
    app: {
      name: 'GameCounter BR',
      description: 'Una herramienta para gamers que facilita el seguimiento de datos de juegos.'
    },
    tournament: {
      title: 'Torneos',
      new: 'Nuevo Torneo',
      load: 'Cargar Torneo',
      name: 'Nombre del Torneo',
      game: 'Juego',
      createTournament: 'Crear Torneo',
      players: 'Jugadores',
      matches: 'Partidas',
      stats: 'Estadísticas',
      share: 'Compartir',
      randomize: 'Aleatorizar',
      addPlayer: 'Añadir Jugador',
      playerName: 'Nombre del Jugador',
      addMatch: 'Añadir Partida',
      player1: 'Jugador 1',
      player2: 'Jugador 2',
      winner: 'Ganador',
      loser: 'Perdedor',
      score: 'Puntuación',
      selectPlayer: 'Seleccionar Jugador',
      noPlayers: 'No hay jugadores añadidos',
      noMatches: 'No hay partidas registradas',
      confirmDelete: '¿Está seguro que desea eliminar?',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      save: 'Guardar',
      update: 'Actualizar',
      standings: 'Clasificación',
      wins: 'Victorias',
      losses: 'Derrotas',
      winRate: 'Tasa de Victorias',
      actions: 'Acciones',
      shareTitle: 'Resultados del Torneo',
      shareText: 'Mira los resultados del torneo',
      select: 'Seleccionar',
      noTournaments: 'No se encontraron torneos',
      createNew: 'Crear Nuevo'
    },
    dice: {
      title: 'Dados de RPG',
      roll: 'Lanzar Dado',
      history: 'Historial',
      stats: 'Estadísticas',
      clearHistory: 'Limpiar Historial',
      noHistory: 'Sin historial de lanzamientos',
      rolls: 'lanzamientos',
      average: 'Promedio',
      maxRoll: 'Máximo'
    },
    magic: {
      title: 'Contador de Magic',
      playerSettings: 'Configuración del Jugador',
      playerName: 'Nombre del Jugador',
      playerColor: 'Color del Jugador',
      removePlayer: 'Eliminar Jugador',
      addPlayer: 'Añadir Jugador',
      resetLife: 'Reiniciar Vida',
      confirmReset: 'Confirmar Reinicio',
      resetConfirmMessage: '¿Está seguro que desea reiniciar la vida de todos los jugadores?',
      startingLife: 'Vida Inicial',
      reset: 'Reiniciar',
      backToHome: 'Volver al Inicio'
    }
  }
};

export default translations;