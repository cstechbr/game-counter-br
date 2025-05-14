

import { Card } from '@/components/ui/card';
import { Users, Gamepad, Star, Trophy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import { useTournament } from '@/contexts/TournamentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { shareTournamentAsImage, shareTournamentAsText } from '@/utils/shareUtils';
import { toast } from 'sonner';

export function TournamentStats() {
  const { currentTournament } = useTournament();
  const { t } = useLanguage();
  const [isSharing, setIsSharing] = useState(false);
  
  if (!currentTournament) return null;
  
  const completedMatches = currentTournament.matches.filter(m => m.completed);
  const totalMatches = currentTournament.matches.length;
  const totalScore = currentTournament.players.reduce((sum, player) => sum + player.score, 0);
  const completionPercentage = totalMatches > 0 ? (completedMatches.length / totalMatches) * 100 : 0;
  
  let topPlayer = { name: "N/A", score: 0 };
  if (currentTournament.players.length > 0) {
    topPlayer = currentTournament.players.reduce(
      (max, player) => player.score > max.score ? { name: player.name, score: player.score } : max, 
      { name: currentTournament.players[0].name, score: currentTournament.players[0].score }
    );
  }

  const handleShareTournament = async () => {
    if (!currentTournament || isSharing) return;
    
    setIsSharing(true);
    
    try {
      // Try to share as image first
      await shareTournamentAsImage(currentTournament.id, (success) => {
        if (!success) {
          // If image sharing fails, fall back to text
          shareTournamentAsText(currentTournament, (textSuccess) => {
            if (textSuccess) {
              toast.success(t('tournament.shareSuccess'));
            } else {
              toast.error(t('tournament.shareError'));
            }
            setIsSharing(false);
          });
        } else {
          toast.success(t('tournament.shareSuccess'));
          setIsSharing(false);
        }
      });
    } catch (error) {
      console.error("Error sharing tournament:", error);
      toast.error(t('tournament.shareError'));
      setIsSharing(false);
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-100 rounded-full dark:bg-blue-900">
                <Users className="h-6 w-6 text-blue-700 dark:text-blue-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('tournament.players')}</p>
                <h4 className="text-2xl font-bold">{currentTournament.players.length}</h4>
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-purple-100 rounded-full dark:bg-purple-900">
                <Gamepad className="h-6 w-6 text-purple-700 dark:text-purple-300" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">{t('tournament.matches')}</p>
                <h4 className="text-2xl font-bold">
                  {completedMatches.length}/{totalMatches}
                </h4>
                <Progress value={completionPercentage} className="h-1 mt-2" />
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-green-100 rounded-full dark:bg-green-900">
                <Star className="h-6 w-6 text-green-700 dark:text-green-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('tournament.totalPoints')}</p>
                <h4 className="text-2xl font-bold">{totalScore}</h4>
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-yellow-100 rounded-full dark:bg-yellow-900">
                <Trophy className="h-6 w-6 text-yellow-600 dark:text-yellow-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('tournament.topPlayer')}</p>
                <h4 className="text-xl font-bold truncate">{topPlayer.name}</h4>
                <p className="text-sm text-muted-foreground">{topPlayer.score} {t('tournament.points')}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="flex justify-end">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                onClick={handleShareTournament}
                disabled={isSharing || currentTournament.players.length === 0}
                className="flex items-center gap-2"
              >
                <Share2 className="h-4 w-4" />
                {t('tournament.shareResults')}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('tournament.shareTooltip')}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
