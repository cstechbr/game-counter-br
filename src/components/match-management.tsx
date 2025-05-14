
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, Gamepad, Shuffle } from 'lucide-react';
import { useTournament } from '@/contexts/TournamentContext';
import { useLanguage } from '@/contexts/LanguageContext';

export function MatchManagement() {
  const { currentTournament, createMatch, updateMatchScore, completeMatch, generateRandomMatches } = useTournament();
  const { t } = useLanguage();
  const [player1Id, setPlayer1Id] = useState('');
  const [player2Id, setPlayer2Id] = useState('');
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [player1Score, setPlayer1Score] = useState<number>(0);
  const [player2Score, setPlayer2Score] = useState<number>(0);

  const handleCreateMatch = () => {
    if (player1Id && player2Id) {
      createMatch(player1Id, player2Id);
      setPlayer1Id('');
      setPlayer2Id('');
    }
  };

  const handleEditMatch = (matchId: string) => {
    const match = currentTournament?.matches.find(m => m.id === matchId);
    if (match) {
      setEditingMatchId(matchId);
      setPlayer1Score(match.player1Score);
      setPlayer2Score(match.player2Score);
    }
  };

  const handleSaveScore = (matchId: string) => {
    updateMatchScore(matchId, player1Score, player2Score);
    setEditingMatchId(null);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  if (!currentTournament) {
    return null;
  }

  // Get player name by ID
  const getPlayerName = (playerId: string) => {
    return currentTournament.players.find(p => p.id === playerId)?.name || t('tournament.unknown');
  };

  // Sort matches with newest first
  const sortedMatches = [...currentTournament.matches].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <Card className="shadow-md">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Gamepad className="h-5 w-5" />
            {t('tournament.matches')}
          </CardTitle>
          {currentTournament.matches.length > 0 && (
            <CardDescription>
              {currentTournament.matches.filter(m => m.completed).length} / {currentTournament.matches.length} {t('tournament.completed')}
            </CardDescription>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {currentTournament.players.length < 2 ? (
          <div className="text-center py-4 text-muted-foreground">
            {t('tournament.notEnoughPlayers')}
          </div>
        ) : (
          <div className="grid gap-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="player1">{t('tournament.player1')}</Label>
                <Select value={player1Id} onValueChange={setPlayer1Id}>
                  <SelectTrigger id="player1">
                    <SelectValue placeholder={`${t('tournament.select')} ${t('tournament.player1')}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {currentTournament.players.map((player) => (
                      <SelectItem 
                        key={player.id} 
                        value={player.id}
                        disabled={player.id === player2Id}
                      >
                        {player.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="player2">{t('tournament.player2')}</Label>
                <Select value={player2Id} onValueChange={setPlayer2Id}>
                  <SelectTrigger id="player2">
                    <SelectValue placeholder={`${t('tournament.select')} ${t('tournament.player2')}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {currentTournament.players.map((player) => (
                      <SelectItem 
                        key={player.id} 
                        value={player.id}
                        disabled={player.id === player1Id}
                      >
                        {player.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                onClick={handleCreateMatch}
                disabled={!player1Id || !player2Id}
                className="sm:w-auto"
              >
                {t('tournament.createMatch')}
              </Button>
              <Button
                variant="outline"
                onClick={generateRandomMatches}
                className="flex items-center gap-2"
              >
                <Shuffle className="h-4 w-4" />
                {t('tournament.randomizeMatches')}
              </Button>
            </div>
          </div>
        )}

        {sortedMatches.length > 0 ? (
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('tournament.players')}</TableHead>
                  <TableHead className="text-center">{t('tournament.score')}</TableHead>
                  <TableHead className="text-right">{t('tournament.date')}</TableHead>
                  <TableHead className="w-[100px] text-right">{t('tournament.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedMatches.map((match) => (
                  <TableRow key={match.id} className={match.completed ? "bg-muted/20" : ""}>
                    <TableCell>
                      <div className="font-medium">
                        {getPlayerName(match.player1Id)} {t('tournament.vs')} {getPlayerName(match.player2Id)}
                      </div>
                      {match.completed && (
                        <Badge variant={match.player1Score > match.player2Score ? "default" : "secondary"} className="mt-1">
                          {match.player1Score > match.player2Score 
                            ? `${getPlayerName(match.player1Id)} ${t('tournament.won')}` 
                            : match.player2Score > match.player1Score 
                              ? `${getPlayerName(match.player2Id)} ${t('tournament.won')}`
                              : t('tournament.draw')}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {editingMatchId === match.id ? (
                        <div className="flex items-center justify-center gap-2">
                          <Input
                            type="number"
                            value={player1Score}
                            onChange={(e) => setPlayer1Score(parseInt(e.target.value) || 0)}
                            className="w-12 text-center p-1 h-8"
                            min={0}
                          />
                          <span>:</span>
                          <Input
                            type="number"
                            value={player2Score}
                            onChange={(e) => setPlayer2Score(parseInt(e.target.value) || 0)}
                            className="w-12 text-center p-1 h-8"
                            min={0}
                          />
                        </div>
                      ) : (
                        <div className="font-bold">
                          {match.player1Score} : {match.player2Score}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatDate(match.timestamp)}
                    </TableCell>
                    <TableCell className="text-right space-x-1">
                      {!match.completed && (
                        <>
                          {editingMatchId === match.id ? (
                            <Button size="sm" variant="outline" onClick={() => handleSaveScore(match.id)}>
                              {t('common.save')}
                            </Button>
                          ) : (
                            <>
                              <Button size="sm" variant="outline" onClick={() => handleEditMatch(match.id)}>
                                {t('common.edit')}
                              </Button>
                              <Button size="sm" variant="default" onClick={() => completeMatch(match.id)}>
                                <Check className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            {t('tournament.noMatchesYet')}
          </div>
        )}
      </CardContent>
    </Card>
  );
}