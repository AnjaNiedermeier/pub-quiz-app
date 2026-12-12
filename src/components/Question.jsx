import React from "react";
import MediaDisplay from "./common/MediaDisplay";

// Props:
// question: {question, type, options, multimedia}
// currentRound: number
// totalRounds: number
// questionNumber: number
// totalQuestions: number
// onNext: function to go to next question
export default function Question({ question, currentRound, totalRounds, questionNumber, totalQuestions, onNext }) {
  if (!question) {
    return <p>Keine Fragen verfügbar.</p>;
  }

  const hasImage =
    question.multimedia &&
    (question.multimedia.endsWith(".jpg") || question.multimedia.endsWith(".png"));

  return (
    <div className="max-w-5xl mx-auto p-8 relative min-h-[500px] flex flex-col">
      {/* Watermark Top-Left */}
      <div className="absolute top-0 left-0 pointer-events-none">
        <span className="font-pub-header text-xl md:text-2xl font-bold text-amber-800 opacity-30 select-none tracking-wider">
          ? FRAGE
        </span>
      </div>

      {/* Content Area */}
      <div className="flex-1 pb-16 font-pub-body flex flex-col justify-center">
        {/* Round Subtitle */}
        <p className="font-pub-body text-center text-stone-600 text-xl mb-2">
          Runde {currentRound} von {totalRounds} • Frage {questionNumber} von {totalQuestions}
        </p>
        
        {/* Question */}
        <h3 className="font-pub-header text-4xl md:text-4xl text-center font-bold text-stone-800 my-4 leading-tight">
          {question.question}
        </h3>

        {/* Multimedia */}
        <MediaDisplay multimedia={question.multimedia} />

        {/* Multiple Choice */}
        {question.type === "multiple-choice" && question.options && (
          <ul
            className={`grid grid-cols-1 md:grid-cols-2 gap-4 my-6 ${
              !hasImage ? "mt-10" : ""
            }`}
          >
            {question.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i);
              return (
                <li
                  key={i}
                  className="p-4 bg-white/80 border-2 border-stone-400 rounded-lg flex items-center gap-3 transition-colors"
                >
                  <span className="text-3xl font-bold text-amber-800 font-pub-header w-10">{letter})</span>
                  <span className="text-stone-800 text-3xl">{opt}</span>
                </li>
              );
            })}
          </ul>
        )}

        {/* Yes / No */}
        {question.type === "yes-no" && (
          <div className="flex gap-4 my-12">
            <div className="flex-1 px-6 py-6 min-h-[120px] border-2 border-stone-400 rounded-lg bg-white/80 text-stone-800 font-semibold text-2xl flex items-center justify-center gap-2">
              👍 Ja
            </div>
            <div className="flex-1 px-6 py-6 min-h-[120px] border-2 border-stone-400 rounded-lg bg-white/80 text-stone-800 font-semibold text-2xl flex items-center justify-center gap-2">
              👎 Nein
            </div>
          </div>
        )}

        {/* Free Text - just show the question */}
      </div>

      {/* Fixed Next Button */}
      <div className="absolute bottom-8 right-8">
        <button
          onClick={onNext}
          className="font-pub-body btn-pub px-6 py-3 rounded-lg font-semibold"
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
