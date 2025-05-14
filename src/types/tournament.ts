
export interface Player {
    id: string;
    name: string;
    score: number;
    wins: number;
    losses: number;
  }
  
  export interface Match {
    id: string;
    player1Id: string;
    player2Id: string;
    player1Score: number;
    player2Score: number;
    completed: boolean;
    timestamp: number;
  }
  
  export interface Tournament {
    id: string;
    name: string;
    game: string;
    players: Player[];
    matches: Match[];
    createdAt: number;
    updatedAt: number;
  }
  
  export type Language = 'pt-BR' | 'en-US' | 'es-ES';
  
  export interface SharingData {
    title: string;
    text: string;
    url: string;
  }
  