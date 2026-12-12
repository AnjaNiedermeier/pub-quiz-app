import React, { useState } from "react";

// Props:
// teams: [{name: string, score: number}]
// questions: [{question, answer}]  ← new prop
// currentRound: number
// totalRounds: number
// onSubmit: function(roundScores) => updates total scores and moves to next round
export default function ScoreInput({ teams, questions, currentRound, totalRounds, onSubmit }) {
  const [roundScores, setRoundScores] = useState(
    teams.map(t => ({ name: t.name, points: 0 }))
  );

  const handleChange = (index, value) => {
    setRoundScores(prev => {
      const copy = [...prev];
      copy[index].points = Number(value);
      return copy;
    });
  };

  const handleSubmit = () => {
    onSubmit(roundScores);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 relative min-h-[500px] flex flex-col">
      <div className="mb-6">
        <p className="font-pub-body text-center text-stone-600 text-lg mb-4">
          Runde {currentRound} von {totalRounds}
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <h2 className="font-pub-header text-2xl font-bold text-center text-stone-800 flex items-center justify-center gap-2">
            📊 Punkte
          </h2>
          <h2 className="font-pub-header text-2xl font-bold text-center text-stone-800 flex items-center justify-center gap-2">
            📝 Fragen & Antworten
          </h2>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 pb-16 font-pub-body">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Team Scores */}
          <div className="space-y-3 bg-white/50 p-4 rounded-lg border-2 border-stone-300">
            {roundScores.map((team, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-white/80 border border-stone-300"
              >
                <span className="font-semibold text-lg text-stone-800">{team.name}</span>
                <input
                  type="number"
                  value={team.points}
                  onChange={e => handleChange(i, e.target.value)}
                  className="w-24 border-2 border-stone-400 rounded-lg px-3 py-2 text-center bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-600"
                />
              </div>
            ))}
          </div>

          {/* Right: Questions & Answers */}
          <div className="space-y-4">
            <ul className="space-y-3">
              {questions.map((q, i) => {
                let answerText = q.answer;

                // If multiple choice → add letter index
                if (q.type === "multiple-choice" && Array.isArray(q.options)) {
                  const index = q.options.indexOf(q.answer);
                  if (index !== -1) {
                    const letter = String.fromCharCode(65 + index); // 65 = 'A'
                    answerText = `${letter}) ${q.answer}`;
                  }
                }

                return (
                  <li key={i} className="p-4 border-2 border-stone-300 rounded-lg bg-white/80 shadow-sm">
                    <p className="font-semibold mb-1 text-stone-800">
                      Frage {i + 1}: {q.question}
                    </p>
                    <p className="text-green-800 font-medium">
                      ✓ Antwort: {answerText}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Fixed Button */}
      <div className="absolute bottom-6 right-6">
        <button
          onClick={handleSubmit}
          className="font-pub-body btn-pub px-6 py-3 rounded-lg font-semibold"
        >
          ✓ Punkte Bestätigen
        </button>
      </div>
    </div>
  );
}
