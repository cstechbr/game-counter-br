'use client'
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { Match, Player, Tournament } from '@/types/tournament';
import { toast } from 'sonner';

interface TournamentContextType {
  tournaments: Tournament[];
  currentTournament: Tournament | null;
  createTournament: (name: string, game: string) => Tournament;
  deleteTournament: (id: string) => void;
  setCurrentTournament: (id: string | null) => void;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  createMatch: (player1Id: string, player2Id: string) => void;
  updateMatchScore: (matchId: string, player1Score: number, player2Score: number) => void;
  completeMatch: (matchId: string) => void;
  resetCurrentTournament: () => void;
  generateRandomMatches: () => void;
}

const TournamentContext = createContext<TournamentContextType | undefined>(undefined);

export const useTournament = () => {
  const context = useContext(TournamentContext);
  if (!context) {
    throw new Error('useTournament must be used within a TournamentProvider');
  }
  return context;
};

export const TournamentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [currentTournament, setCurrentTournamentState] = useState<Tournament | null>(null);
  const { t } = useLanguage();

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedTournaments = localStorage.getItem('tournaments');
    if (savedTournaments) {
      try {
        setTournaments(JSON.parse(savedTournaments));
      } catch (e) {
        console.error('Failed to parse tournaments from localStorage', e);
        // If parsing fails, reset localStorage
        localStorage.removeItem('tournaments');
      }
    }

    const currentTournamentId = localStorage.getItem('currentTournamentId');
    if (currentTournamentId && savedTournaments) {
      try {
        const parsedTournaments = JSON.parse(savedTournaments);
        const tournament = parsedTournaments.find((t: Tournament) => t.id === currentTournamentId);
        if (tournament) {
          setCurrentTournamentState(tournament);
        }
      } catch (e) {
        console.error('Failed to set current tournament', e);
      }
    }
  }, []);

  // Save tournaments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tournaments', JSON.stringify(tournaments));
  }, [tournaments]);

  // Save current tournament ID to localStorage
  useEffect(() => {
    if (currentTournament) {
      localStorage.setItem('currentTournamentId', currentTournament.id);
    } else {
      localStorage.removeItem('currentTournamentId');
    }
  }, [currentTournament]);

  const createTournament = (name: string, game: string) => {
    const newTournament: Tournament = {
      id: `tournament_${Date.now()}`,
      name,
      game,
      players: [],
      matches: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setTournaments((prev) => [...prev, newTournament]);
    setCurrentTournamentState(newTournament);
    toast.success(`${t('tournament.createTournament')}: ${name}`);
    return newTournament;
  };

  const deleteTournament = (id: string) => {
    setTournaments((prev) => prev.filter((tournament) => tournament.id !== id));
    if (currentTournament?.id === id) {
      setCurrentTournamentState(null);
    }
    toast.success(t('tournament.deleteTournament'));
  };

  const setCurrentTournament = (id: string | null) => {
    if (!id) {
      setCurrentTournamentState(null);
      return;
    }

    const tournament = tournaments.find((t) => t.id === id);
    if (tournament) {
      setCurrentTournamentState(tournament);
    } else {
      toast.error(t('tournament.noTournamentSelected'));
    }
  };

  const updateTournamentInList = (updatedTournament: Tournament) => {
    setTournaments((prev) =>
      prev.map((t) => (t.id === updatedTournament.id ? updatedTournament : t))
    );
    if (currentTournament?.id === updatedTournament.id) {
      setCurrentTournamentState(updatedTournament);
    }
  };

  const addPlayer = (name: string) => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    // Check if player with this name already exists
    if (currentTournament.players.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      toast.error(`${t('tournament.player')} ${name} ${t('tournament.already')}`);
      return;
    }

    const newPlayer: Player = {
      id: `player_${Date.now()}`,
      name,
      score: 0,
      wins: 0,
      losses: 0,
    };

    const updatedTournament = {
      ...currentTournament,
      players: [...currentTournament.players, newPlayer],
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
    toast.success(`${t('tournament.player')} ${name} ${t('tournament.added')}`);
  };

  const removePlayer = (id: string) => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    const playerName = currentTournament.players.find(p => p.id === id)?.name;
    
    // Remove player from players array
    const updatedTournament = {
      ...currentTournament,
      players: currentTournament.players.filter((p) => p.id !== id),
      // Remove any matches involving this player
      matches: currentTournament.matches.filter(
        (m) => m.player1Id !== id && m.player2Id !== id
      ),
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
    toast.success(`${t('tournament.player')} ${playerName || t('tournament.unknown')} ${t('tournament.removed')}`);
  };

  const createMatch = (player1Id: string, player2Id: string) => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    if (player1Id === player2Id) {
      toast.error(t('tournament.samePlayerError'));
      return;
    }

    // Check if match between these players already exists
    const matchExists = currentTournament.matches.some(
      m => 
        (m.player1Id === player1Id && m.player2Id === player2Id) || 
        (m.player1Id === player2Id && m.player2Id === player1Id)
    );

    if (matchExists) {
      toast.error(t('tournament.matchExistsError'));
      return;
    }

    const newMatch: Match = {
      id: `match_${Date.now()}`,
      player1Id,
      player2Id,
      player1Score: 0,
      player2Score: 0,
      completed: false,
      timestamp: Date.now(),
    };

    const updatedTournament = {
      ...currentTournament,
      matches: [...currentTournament.matches, newMatch],
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
    toast.success(t('tournament.matchCreated'));
  };

  const updateMatchScore = (
    matchId: string,
    player1Score: number,
    player2Score: number
  ) => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    const updatedMatches = currentTournament.matches.map((match) => {
      if (match.id === matchId) {
        return {
          ...match,
          player1Score,
          player2Score,
        };
      }
      return match;
    });

    const updatedTournament = {
      ...currentTournament,
      matches: updatedMatches,
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
  };

  const completeMatch = (matchId: string) => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    const matchToComplete = currentTournament.matches.find((m) => m.id === matchId);
    
    if (!matchToComplete) {
      toast.error(t('tournament.matchNotFound'));
      return;
    }
    
    if (matchToComplete.completed) {
      toast.error(t('tournament.matchAlreadyCompleted'));
      return;
    }

    // Update match to completed
    const updatedMatches = currentTournament.matches.map((match) => {
      if (match.id === matchId) {
        return {
          ...match,
          completed: true,
        };
      }
      return match;
    });

    // Update player scores, wins, and losses
    const updatedPlayers = currentTournament.players.map((player) => {
      if (player.id === matchToComplete.player1Id) {
        const wins = matchToComplete.player1Score > matchToComplete.player2Score ? 1 : 0;
        const losses = matchToComplete.player1Score < matchToComplete.player2Score ? 1 : 0;
        return {
          ...player,
          score: player.score + matchToComplete.player1Score,
          wins: player.wins + wins,
          losses: player.losses + losses,
        };
      }
      if (player.id === matchToComplete.player2Id) {
        const wins = matchToComplete.player2Score > matchToComplete.player1Score ? 1 : 0;
        const losses = matchToComplete.player2Score < matchToComplete.player1Score ? 1 : 0;
        return {
          ...player,
          score: player.score + matchToComplete.player2Score,
          wins: player.wins + wins,
          losses: player.losses + losses,
        };
      }
      return player;
    });

    const updatedTournament = {
      ...currentTournament,
      players: updatedPlayers,
      matches: updatedMatches,
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
    toast.success(t('tournament.matchCompleted'));
  };

  const generateRandomMatches = () => {
    if (!currentTournament) {
      toast.error(t('tournament.noTournamentSelected'));
      return;
    }

    if (currentTournament.players.length < 2) {
      toast.error(t('tournament.notEnoughPlayers'));
      return;
    }

    // Create an array of all possible player pairs
    const playerIds = currentTournament.players.map(p => p.id);
    const possiblePairs: [string, string][] = [];
    
    for (let i = 0; i < playerIds.length; i++) {
      for (let j = i + 1; j < playerIds.length; j++) {
        // Check if this pair already has a match
        const matchExists = currentTournament.matches.some(
          m => 
            (m.player1Id === playerIds[i] && m.player2Id === playerIds[j]) || 
            (m.player1Id === playerIds[j] && m.player2Id === playerIds[i])
        );
        
        if (!matchExists) {
          possiblePairs.push([playerIds[i], playerIds[j]]);
        }
      }
    }

    // If no possible pairs left, show message
    if (possiblePairs.length === 0) {
      toast.info(t('tournament.noMoreMatches'));
      return;
    }

    // Shuffle the pairs
    for (let i = possiblePairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [possiblePairs[i], possiblePairs[j]] = [possiblePairs[j], possiblePairs[i]];
    }

    // Create matches for all pairs
    const newMatches = possiblePairs.map(([player1Id, player2Id]) => ({
      id: `match_${Date.now()}_${player1Id}_${player2Id}`,
      player1Id,
      player2Id,
      player1Score: 0,
      player2Score: 0,
      completed: false,
      timestamp: Date.now() + Math.floor(Math.random() * 1000),
    }));

    const updatedTournament = {
      ...currentTournament,
      matches: [...currentTournament.matches, ...newMatches],
      updatedAt: Date.now(),
    };

    updateTournamentInList(updatedTournament);
    toast.success(`${newMatches.length} ${t('tournament.matchesCreated')}`);
  };

  const resetCurrentTournament = () => {
    setCurrentTournamentState(null);
  };

  const contextValue = {
    tournaments,
    currentTournament,
    createTournament,
    deleteTournament,
    setCurrentTournament,
    addPlayer,
    removePlayer,
    createMatch,
    updateMatchScore,
    completeMatch,
    resetCurrentTournament,
    generateRandomMatches,
  };

  return (
    <TournamentContext.Provider value={contextValue}>
      {children}
    </TournamentContext.Provider>
  );
};