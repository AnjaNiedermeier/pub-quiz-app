import React from "react";
import { calculateRanks, hasTieForFirst, getFirstPlaceTies } from "../utils/ranking";

// Props:
// teams: [{ name: string, score: number }]
// onRestart: function to restart or go back to setup
export default function FinalScoreboard({ teams, onRestart }) {
  const rankedTeams = calculateRanks(teams);
  const isTieForFirst = hasTieForFirst(rankedTeams);
  const tiedWinners = getFirstPlaceTies(rankedTeams);

  const getRankStyle = (rank) => {
    switch (rank) {
      case 1:
        return "rank-gold"; // 1st - gold medal
      case 2:
        return "rank-silver";   // 2nd - silver
      case 3:
        return "rank-bronze";  // 3rd - bronze
      default:
        return "bg-white/80 border-2 border-stone-300";    // others
    }
  };

  const getEmoji = (rank) => {
    switch (rank) {
      case 1:
        return "🏆";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 text-center relative min-h-[500px] flex flex-col">
      {/* Trophy Animation */}
      <div className="text-6xl mb-2 animate-bounce">🏆</div>
      <h1 className="font-pub-header text-4xl font-bold text-stone-800">Spielergebnis</h1>
      
      {/* Content Area */}
      <div className="flex-1 pb-16 mt-6 font-pub-body">
        {isTieForFirst && (
          <div className="bg-amber-100 border-2 border-amber-500 text-amber-900 px-4 py-3 rounded-lg mb-6 max-w-md mx-auto">
            <span className="font-bold">Gleichstand!</span> {tiedWinners.map(t => t.name).join(" & ")} teilen sich den ersten Platz!
          </div>
        )}

        <ul className="space-y-4 max-w-md mx-auto">
          {rankedTeams.map((team) => (
            <li
              key={team.name}
              className={`${getRankStyle(team.rank)} flex justify-between items-center px-6 py-4 rounded-lg shadow-md ${team.rank === 1 ? 'transform scale-105' : ''}`}
            >
              <span className={`font-semibold flex items-center gap-2 ${team.rank === 1 ? "text-2xl" : "text-lg"}`}>
                {getEmoji(team.rank)} {team.name}
              </span>
              <span className={`font-bold ${team.rank === 1 ? "text-xl" : "text-lg"}`}>{team.score} Punkte</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Fixed Button */}
      <div className="absolute bottom-6 right-6">
        <button
          onClick={onRestart}
          className="font-pub-body btn-pub px-6 py-3 rounded-lg font-semibold"
        >
        Neustart
        </button>
      </div>
    </div>
  );
}
