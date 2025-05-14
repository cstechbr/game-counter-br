
import { Tournament } from "@/types/tournament";
import html2canvas from "html2canvas";

export const shareTournamentAsImage = async (
  tournamentId: string,
  callback: (success: boolean) => void
) => {
  try {
    // Find the tournament element to capture
    const element = document.getElementById(`tournament-${tournamentId}`);
    if (!element) {
      console.error("Tournament element not found");
      callback(false);
      return;
    }

    // Use html2canvas to create an image
    const canvas = await html2canvas(element, {
      backgroundColor: "#1a1f2c",
      scale: 2,
      logging: false,
      allowTaint: true,
      useCORS: true,
    });

    // Convert canvas to blob
    canvas.toBlob(async (blob) => {
      if (!blob) {
        console.error("Failed to create blob from canvas");
        callback(false);
        return;
      }

      try {
        // Create a file from the blob
        const file = new File([blob], "tournament-results.png", {
          type: "image/png",
        });

        // Share the file
        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Tournament Results",
          });
          callback(true);
        } else {
          // Fallback for browsers that don't support sharing files
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "tournament-results.png";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          callback(true);
        }
      } catch (err) {
        console.error("Error sharing image:", err);
        callback(false);
      }
    }, "image/png");
  } catch (err) {
    console.error("Error creating image:", err);
    callback(false);
  }
};

export const generateTournamentText = (tournament: Tournament): string => {
  // Sort players by score (highest first)
  const sortedPlayers = [...tournament.players].sort((a, b) => b.score - a.score);
  
  let text = `🏆 ${tournament.name} - ${tournament.game}\n\n`;
  
  text += "📊 RANKING:\n";
  sortedPlayers.forEach((player, index) => {
    text += `${index + 1}. ${player.name}: ${player.score} pts (V:${player.wins} D:${player.losses})\n`;
  });
  
  return text;
};

export const shareTournamentAsText = async (
  tournament: Tournament,
  callback: (success: boolean) => void
) => {
  try {
    const text = generateTournamentText(tournament);
    
    if (navigator.share) {
      await navigator.share({
        title: `${tournament.name} - GameCounter BR`,
        text: text,
      });
      callback(true);
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(text);
      callback(true);
    }
  } catch (err) {
    console.error("Error sharing text:", err);
    callback(false);
  }
};