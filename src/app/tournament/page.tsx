import { TournamentDashboard } from "@/components/tournament-dashboard";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { TournamentProvider } from "@/contexts/TournamentContext";


const TournamentPage = () => {
  return (
    <LanguageProvider>
      <TournamentProvider>
        <div className="min-h-screen  overflow-auto flex justify-center items-center">
          <TournamentDashboard />
        </div>
      </TournamentProvider>
    </LanguageProvider>
  );
};

export default TournamentPage;