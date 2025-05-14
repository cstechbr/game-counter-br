
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Gamepad, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTournament } from '@/contexts/TournamentContext';
import { useLanguage } from '@/contexts/LanguageContext';

const FIGHTING_GAMES = [
  "Street Fighter 6",
  "Tekken 8",
  "The King of Fighters XV",
  "Mortal Kombat 1",
  "Guilty Gear Strive",
  "Dragon Ball FighterZ",
  "Virtua Fighter 5",
  "BlazBlue",
  "Soul Calibur VI",
  "Granblue Fantasy Versus",
  "Custom Game"
];

export function TournamentSelector() {
  const { tournaments, currentTournament, createTournament, setCurrentTournament, deleteTournament } = useTournament();
  const { t } = useLanguage();
  const [newTournamentName, setNewTournamentName] = useState('');
  const [selectedGame, setSelectedGame] = useState(FIGHTING_GAMES[0]);
  const [customGame, setCustomGame] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const handleCreateTournament = () => {
    const name = newTournamentName.trim();
    const game = selectedGame === "Custom Game" ? customGame.trim() : selectedGame;

    if (name && (selectedGame !== "Custom Game" || customGame.trim())) {
      createTournament(name, game);
      setNewTournamentName('');
      setCustomGame('');
      setOpenDialog(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <Card className="mb-6 shadow-md">
      <CardHeader className="pb-2">
        <CardTitle>{t('tournament.management')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Label className="text-sm font-medium">{t('tournament.currentTournament')}</Label>
          {currentTournament ? (
            <div className="flex items-center justify-between mt-1">
              <div>
                <h3 className="text-lg font-semibold">{currentTournament.name}</h3>
                <p className="text-sm text-muted-foreground">{currentTournament.game}</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setCurrentTournament(null)}
              >
                {t('common.close')}
              </Button>
            </div>
          ) : (
            <p className="text-muted-foreground mt-1">{t('tournament.noTournamentSelected')}</p>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">{t('tournament.newTournament')}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('tournament.createTournament')}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">{t('tournament.tournamentName')}</Label>
                  <Input
                    id="name"
                    value={newTournamentName}
                    onChange={(e) => setNewTournamentName(e.target.value)}
                    placeholder={t('tournament.enterTournamentName')}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="game">{t('tournament.selectGame')}</Label>
                  <Select value={selectedGame} onValueChange={setSelectedGame}>
                    <SelectTrigger id="game">
                      <SelectValue placeholder={t('tournament.selectFightingGame')} />
                    </SelectTrigger>
                    <SelectContent>
                      {FIGHTING_GAMES.map((game) => (
                        <SelectItem key={game} value={game}>
                          {game}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {selectedGame === "Custom Game" && (
                  <div className="grid gap-2">
                    <Label htmlFor="customGame">{t('tournament.customGame')}</Label>
                    <Input
                      id="customGame"
                      value={customGame}
                      onChange={(e) => setCustomGame(e.target.value)}
                      placeholder={t('tournament.enterCustomGameName')}
                    />
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button onClick={handleCreateTournament}>{t('tournament.createTournament')}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {tournaments.length > 0 && !currentTournament && (
            <Select onValueChange={(value) => setCurrentTournament(value)}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder={t('tournament.loadTournament')} />
              </SelectTrigger>
              <SelectContent>
                {tournaments.map((tournament) => (
                  <SelectItem key={tournament.id} value={tournament.id}>
                    {tournament.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {tournaments.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">{t('tournament.yourTournaments')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {tournaments.map((tournament) => (
                <Card key={tournament.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-3">
                    <div className="flex flex-col">
                      <div className="mb-2">
                        <div className="font-medium truncate">{tournament.name}</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Gamepad className="h-3 w-3" />
                          {tournament.game}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(tournament.createdAt)}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <User className="h-3 w-3" />
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            {tournament.players.length} {t('tournament.players')}
                          </Badge>
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            {tournament.matches.filter(m => m.completed).length}/{tournament.matches.length} {t('tournament.matches')}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-auto">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="flex-1 h-8"
                          onClick={() => setCurrentTournament(tournament.id)}
                        >
                          {t('common.open')}
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          className="h-8"
                          onClick={() => deleteTournament(tournament.id)}
                        >
                          {t('common.delete')}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}