import React, { useState, useEffect } from "react";

// SetupGame.jsx
// Props:
// - teams: initial teams array
// - rounds: initial rounds number
// - onStartGame(teams, rounds): callback to start the game

export default function SetupGame({ teams, rounds: initialRounds, onStartGame }) {
  const [numTeams, setNumTeams] = useState(teams.length);
  const [numRounds, setNumRounds] = useState(initialRounds);
  const [teamNames, setTeamNames] = useState(teams.map(team => team.name));
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    // initialize teamNames when numTeams changes (but keep existing values)
    setTeamNames((prev) => {
      const next = Array.from({ length: numTeams }, (_, i) => prev[i] ?? `Team ${i + 1}`);
      return next;
    });
  }, [numTeams]);

  function handleTeamNameChange(index, value) {
    setTeamNames((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  }

  function validate() {
    const errs = [];
    if (!Number.isInteger(Number(numTeams)) || numTeams < 1 || numTeams > 20) {
      errs.push("Anzahl der Teams muss zwischen 1 und 20 sein.");
    }
    if (!Number.isInteger(Number(numRounds)) || numRounds < 1 || numRounds > 20) {
      errs.push("Anzahl der Runden muss zwischen 1 und 20 sein.");
    }
    const trimmedNames = teamNames.map((n) => (n || "").trim());
    const emptyIndex = trimmedNames.findIndex((n) => n.length === 0);
    if (emptyIndex !== -1) {
      errs.push(`Team Name #${emptyIndex + 1} ist leer.`);
    }
    // check for duplicate names
    const duplicates = trimmedNames.filter((v, i, a) => v && a.indexOf(v) !== i);
    if (duplicates.length) errs.push("Doppelte Team Namen vorhanden. Bitte ändern.");

    setErrors(errs);
    return errs.length === 0;
  }

  function handleStartGame(e) {
    e.preventDefault();
    if (!validate()) return;
    const newTeams = teamNames.map((name) => ({ name: name.trim(), score: 0 }));
    onStartGame(newTeams, Number(numRounds));
  }

  return (
    <div className="max-w-5xl mx-auto p-6 relative min-h-[500px] flex flex-col">
      <h2 className="font-pub-header text-4xl font-bold mb-2 text-stone-800 flex items-center gap-3">
        🍺 Pub Quiz
      </h2>
      <p className="font-pub-body text-stone-600 mb-6">Teams und Runden konfigurieren</p>
      
      {/* Content Area */}
      <div className="flex-1 pb-16 font-pub-body">
        <form id="setup-form" onSubmit={handleStartGame} className="space-y-6">
          <div className="flex gap-4 items-end">
            <label className="flex-1">
              <div className="text-sm font-semibold text-stone-700 uppercase tracking-wide">Anzahl Teams</div>
              <input
                type="number"
                min={1}
                max={20}
                value={numTeams}
                onChange={(e) => setNumTeams(Math.max(1, Math.min(20, Number(e.target.value || 1))))}
                className="mt-1 w-full rounded-lg border-2 border-stone-400 bg-white/80 px-3 py-2 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </label>

            <label className="flex-1">
              <div className="text-sm font-semibold text-stone-700 uppercase tracking-wide">Anzahl Runden</div>
              <input
                type="number"
                min={1}
                max={20}
                value={numRounds}
                onChange={(e) => setNumRounds(Math.max(1, Math.min(20, Number(e.target.value || 1))))}
                className="mt-1 w-full rounded-lg border-2 border-stone-400 bg-white/80 px-3 py-2 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </label>
          </div>

          <div className="grid gap-3">
            <div className="text-sm font-semibold text-stone-700 uppercase tracking-wide">Teams</div>
            {teamNames.map((name, i) => (
              <label key={i} className="flex gap-3 items-center">
                <span className="w-8 text-right text-sm font-bold text-amber-800">#{i + 1}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleTeamNameChange(i, e.target.value)}
                  placeholder={`Team ${i + 1} name`}
                  className="flex-1 rounded-lg border-2 border-stone-400 bg-white/80 px-3 py-2 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-200"
                />
              </label>
            ))}
          </div>

          {errors.length > 0 && (
            <div className="bg-red-50 border-2 border-red-300 text-red-800 p-3 rounded-lg">
              <ul className="list-disc pl-5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>

      {/* Fixed Buttons */}
      <div className="absolute bottom-6 right-6 flex gap-3">
        <button
          type="button"
          onClick={() => {
            setNumTeams(2);
            setNumRounds(3);
            setTeamNames(["Team 1", "Team 2"]);
            setErrors([]);
          }}
          className="font-pub-body px-4 py-2 rounded-lg border-2 border-stone-400 bg-stone-200 hover:bg-stone-300 text-stone-700 font-semibold transition"
        >
          Zurücksetzen
        </button>
        <button
          type="submit"
          form="setup-form"
          className="font-pub-body btn-pub px-6 py-2 rounded-lg font-semibold"
        >
          Spiel Beginnen
        </button>
      </div>
    </div>
  );
}
