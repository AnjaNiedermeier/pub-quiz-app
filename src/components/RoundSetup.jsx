import React, { useState, useMemo } from "react";

// Props:
// currentRound: number
// questions: array of all questions
// selectedCategories: array of already used categories
// onSelectCategory(category): callback when category is selected

export default function RoundSetup({ currentRound, questions, selectedCategories, onSelectCategory }) {
  const [chosenCategory, setChosenCategory] = useState("");

  // get all unique categories
  const allCategories = useMemo(() => {
    const set = new Set(questions.map(q => q.category));
    return Array.from(set);
  }, [questions]);

  // Categories not yet chosen
  const availableCategories = useMemo(() => {
    return allCategories.filter(c => !selectedCategories.includes(c));
  }, [allCategories, selectedCategories]);

  // Pick 3 random categories for this round
  const roundCategories = useMemo(() => {
    // Shuffle copy of availableCategories
    const shuffled = [...availableCategories].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  }, [availableCategories]);

  function handleConfirm() {
    if (!chosenCategory) return;
    onSelectCategory(chosenCategory);
  }

  return (
    <div className="max-w-5xl mx-auto p-6 relative min-h-[500px] flex flex-col">
      <h2 className="font-pub-header text-4xl font-bold mb-2 text-stone-800 flex items-center gap-3">
        📋 Runde {currentRound} - Kategorie wählen
      </h2>
      <p className="font-pub-body text-stone-600 mb-6">Wähle eine der verfügbaren Kategorien</p>

      {/* Content Area */}
      <div className="flex-1 pb-16 font-pub-body flex items-center">
        {availableCategories.length === 0 ? (
          <div className="bg-amber-100 text-amber-900 p-4 border-2 border-amber-400 rounded-lg text-center font-semibold w-full">
            ⚠️ Keine Kategorie verfügbar.
          </div>
        ) : (
          <div className="flex flex-wrap gap-4 justify-start w-full">
            {roundCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setChosenCategory(cat)}
                className={`flex-1 min-w-[140px] py-10 px-4 flex items-center justify-center font-semibold text-lg transition-all duration-200 rounded-lg border-2
            ${chosenCategory === cat
              ? 'bg-amber-700 text-white border-amber-700'
              : 'bg-white/80 hover:bg-stone-100 text-stone-800 border-stone-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fixed Button */}
      <div className="absolute bottom-6 right-6">
        <button
          onClick={handleConfirm}
          disabled={!chosenCategory}
          className={`font-pub-body px-6 py-3 rounded-lg font-semibold transition-all duration-200 
    ${chosenCategory 
      ? 'btn-pub'
      : 'bg-stone-300 text-stone-500 border-2 border-stone-400 cursor-not-allowed opacity-70'}`}>
        Runde beginnen
        </button>
      </div>
    </div>
  );
}