
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trophy, X, User, Medal } from 'lucide-react';
import { useTournament } from '@/contexts/TournamentContext';
import { useLanguage } from '@/contexts/LanguageContext';

export function PlayerManagement() {
  const { currentTournament, addPlayer, removePlayer } = useTournament();
  const { t } = useLanguage();
  const [newPlayerName, setNewPlayerName] = useState('');

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      addPlayer(newPlayerName.trim());
      setNewPlayerName('');
    }
  };

  if (!currentTournament) {
    return null;
  }

  // Sort players by score (highest first)
  const sortedPlayers = [...currentTournament.players].sort((a, b) => b.score - a.score);

  return (
    <Card className="shadow-md">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          {t('tournament.players')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAddPlayer} className="flex gap-2 mb-4">
          <Input
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            placeholder={t('tournament.addNewPlayer')}
            className="flex-1"
          />
          <Button type="submit">{t('tournament.addPlayer')}</Button>
        </form>

        {sortedPlayers.length > 0 ? (
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">{t('tournament.rank')}</TableHead>
                  <TableHead>{t('tournament.name')}</TableHead>
                  <TableHead className="text-center">{t('tournament.wins')}</TableHead>
                  <TableHead className="text-center">{t('tournament.losses')}</TableHead>
                  <TableHead className="text-right">{t('tournament.score')}</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedPlayers.map((player, index) => (
                  <TableRow key={player.id} className={index === 0 ? "bg-primary/5" : ""}>
                    <TableCell className="py-2">
                      {index === 0 ? (
                        <Trophy className="h-5 w-5 text-yellow-500" />
                      ) : index === 1 ? (
                        <Medal className="h-5 w-5 text-gray-400" />
                      ) : index === 2 ? (
                        <Medal className="h-5 w-5 text-amber-700" />
                      ) : (
                        <div className="font-medium">{index + 1}</div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium py-2">{player.name}</TableCell>
                    <TableCell className="text-center py-2">{player.wins}</TableCell>
                    <TableCell className="text-center py-2">{player.losses}</TableCell>
                    <TableCell className="text-right py-2">{player.score}</TableCell>
                    <TableCell className="py-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => removePlayer(player.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            {t('tournament.noPlayersYet')}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
