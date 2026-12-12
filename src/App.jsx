import SetupGame from "./components/SetupGame";
import Question from "./components/Question";
import QuestionAnswer from "./components/QuestionAnswer";
import ScoreInput from "./components/ScoreInput";
import Ranking from "./components/Ranking";
import FinalScoreBoard from "./components/FinalScoreBoard";
import { PHASES } from "./utils/constants";
import { useQuestions } from "./hooks/useQuestions";
import { useGameState } from "./hooks/useGameState";

function App() {
  const { questions, loading, error } = useQuestions();
  const game = useGameState(questions);

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p className="text-red-600">Error loading questions: {error}</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/background.jpg')" }}>
      <div className="card-vintage border-retro p-10 max-w-7xl w-full min-h-[500px] my-4">
        {game.gamePhase === PHASES.SETUP && (
          <SetupGame
            teams={game.teams}
            rounds={game.rounds}
            onStartGame={game.startGame}
          />
        )}
        {game.gamePhase === PHASES.QUESTION && (
          <Question
            question={game.currentQuestions[game.currentQuestionIndex]}
            currentRound={game.currentRound}
            totalRounds={game.rounds}
            questionNumber={game.currentQuestionIndex + 1}
            totalQuestions={game.currentQuestions.length}
            onNext={game.handleNextQuestion}
          />
        )}
        {game.gamePhase === PHASES.ANSWER && (
          <QuestionAnswer
            question={game.currentQuestions[game.currentQuestionIndex]}
            currentRound={game.currentRound}
            totalRounds={game.rounds}
            questionNumber={game.currentQuestionIndex + 1}
            totalQuestions={game.currentQuestions.length}
            onNext={game.handleNextQuestionAnswer}
          />
        )}
        {game.gamePhase === PHASES.SCORE_INPUT && (
          <ScoreInput
            teams={game.teams}
            onSubmit={game.handleSubmitScores}
            questions={game.currentQuestions}
            currentRound={game.currentRound}
            totalRounds={game.rounds}
          />
        )}
        {game.gamePhase === PHASES.RANKING && (
          <Ranking
            teams={game.teams}
            currentRound={game.currentRound}
            totalRounds={game.rounds}
            onNextRound={game.handleNextRound}
            onFinish={game.handleFinish}
          />
        )}
        {game.gamePhase === PHASES.FINAL && (
          <FinalScoreBoard
            teams={game.teams}
            onRestart={game.resetGame}
          />
        )}
      </div>
      <button
        onClick={game.goBack}
        className="absolute top-4 left-4 px-3 py-1 font-pub-body font-bold text-cream hover:text-gold hover:translate-y-0.5 transition-colors rounded-lg flex items-center gap-2 drop-shadow-lg"
        style={{ color: '#FDF5E6' }}
      >
        ← Zurück
      </button>
    </div>
  );
}

export default App;