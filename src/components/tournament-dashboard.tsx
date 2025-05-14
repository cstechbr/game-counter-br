'use client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Moon, Settings2, Sun, Trophy } from 'lucide-react';

import { Separator } from '@/components/ui/separator';
import { useTournament } from '@/contexts/TournamentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSelector } from './language-selector';
import { TournamentSelector } from './tournament-selector';
import { TournamentStats } from './tournament-stats';
import { PlayerManagement } from './player-management';
import { MatchManagement } from './match-management';
import GameHeader from './layout/game-header';
import { Button } from './ui/button';
import { useTheme } from './theme-provider';
import { useState } from 'react';

export function TournamentDashboard() {
  const { currentTournament } = useTournament();
  const { t } = useLanguage();
  
  const { theme, setTheme } = useTheme()

  return (
    <div className="container py-6 max-w-5xl">
      <GameHeader title={t('tournament.title')}>
        <div className="w-full flex justify-between items-center gap-4">
          <LanguageSelector />
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </GameHeader>
      
      <TournamentSelector />
      
      {currentTournament && (
        <div 
          id={`tournament-${currentTournament.id}`} 
          className="space-y-6"
        >
          <Card className="border-2 border-primary/10 shadow-lg overflow-hidden">
            <CardHeader className="bg-primary/5 pb-2">
              <div className="flex items-center gap-3">
                <Trophy className="h-6 w-6 text-primary" />
                <CardTitle>{currentTournament.name}</CardTitle>
              </div>
              <p className="text-sm text-muted-foreground">{currentTournament.game}</p>
            </CardHeader>
            <CardContent className="pt-4">
              <TournamentStats />
            </CardContent>
          </Card>
          
          <Separator className="my-6" />
          
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            <PlayerManagement />
            <MatchManagement />
          </div>
        </div>
      )}
    </div>
  );
}