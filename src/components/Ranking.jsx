import React from "react";
import { calculateRanks } from "../utils/ranking";

// Props:
// teams: [{name: string, score: number}]
// currentRound: number
// totalRounds: number
// onNextRound: function to start the next round
// onFinish: function to go to final scoreboard
export default function Ranking({ teams, currentRound, totalRounds, onNextRound, onFinish }) {
  // Calculate ranks with tie-breaker logic
  const rankedTeams = calculateRanks(teams);
  const isLastRound = currentRound >= totalRounds;

  const getRankStyle = (rank) => {
    switch (rank) {
      case 1:
        return "rank-gold"; // 1st place - gold medal
      case 2:
        return "rank-silver";   // 2nd place - silver medal
      case 3:
        return "rank-bronze";  // 3rd place - bronze medal
      default:
        return "bg-white/80 border-2 border-stone-300";    // others
    }
  };

  const getRankEmoji = (rank) => {
    switch (rank) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return "";
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 relative min-h-[500px] flex flex-col">
      <h2 className="font-pub-header text-3xl font-bold mb-2 text-center text-stone-800 flex items-center justify-center gap-3">
        🏆 Punktestand
      </h2>
      <p className="font-pub-body text-center text-stone-600 mb-6">Nach Runde {currentRound} von {totalRounds}</p>

      {/* Content Area */}
      <div className="flex-1 pb-16 font-pub-body">
        <ul className="space-y-3 max-w-lg mx-auto">
          {rankedTeams.map((team) => (
            <li
              key={team.name}
              className={`${getRankStyle(team.rank)} flex justify-between items-center px-6 py-4 rounded-lg shadow-md`}
            >
              <span className={`font-semibold flex items-center gap-2 ${team.rank <= 3 ? 'text-lg' : 'text-base text-stone-700'}`}>
                {getRankEmoji(team.rank)} {team.rank}. {team.name}
              </span>
              <span className={`font-bold ${team.rank <= 3 ? 'text-lg' : 'text-base text-stone-700'}`}>{team.score} Punkte</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Fixed Button */}
      <div className="absolute bottom-6 right-6">
        {isLastRound ? (
          <button
            onClick={onFinish}
            className="font-pub-body btn-pub btn-accent-green px-6 py-3 rounded-lg font-semibold"
          >
            🏆 Endergebnis anzeigen
          </button>
        ) : (
          <button
            onClick={onNextRound}
            className="font-pub-body btn-pub px-6 py-3 rounded-lg font-semibold"
          >
            Nächste Runde →
          </button>
        )}
      </div>
    </div>
  );
}
