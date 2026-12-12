import { useState, useCallback } from "react";
import { PHASES, DEFAULT_CONFIG } from "../utils/constants";

/**
 * Custom hook to manage all game state and logic
 * @param {Array} questions - Array of all available questions
 * @returns {Object} Game state and handlers
 */
export function useGameState(questions) {
  // Game phase management
  const [gamePhase, setGamePhase] = useState(PHASES.SETUP);
  const [phaseHistory, setPhaseHistory] = useState([]);

  // Team & round state
  const [teams, setTeams] = useState(DEFAULT_CONFIG.INITIAL_TEAMS);
  const [rounds, setRounds] = useState(DEFAULT_CONFIG.DEFAULT_ROUNDS);
  const [currentRound, setCurrentRound] = useState(1);

  // Question state
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Helper to transition to a new phase while preserving history
  const goToPhase = useCallback((newPhase) => {
    setPhaseHistory(prev => [...prev, gamePhase]);
    setGamePhase(newPhase);
  }, [gamePhase]);

  // Handle advancing to next question
  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex + 1 < currentQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentQuestionIndex(0);
      goToPhase(PHASES.ANSWER);
    }
  }, [currentQuestionIndex, currentQuestions.length, goToPhase]);

  // Handle advancing to next answer
  const handleNextQuestionAnswer = useCallback(() => {
    if (currentQuestionIndex + 1 < currentQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      goToPhase(PHASES.SCORE_INPUT);
    }
  }, [currentQuestionIndex, currentQuestions.length, goToPhase]);

  // Handle score submission
  const handleSubmitScores = useCallback((roundScores) => {
    // Update total scores
    setTeams(prevTeams => prevTeams.map(team => {
      const roundScore = roundScores.find(r => r.name === team.name)?.points || 0;
      return { ...team, score: team.score + roundScore };
    }));

    setPhaseHistory(prev => [...prev, gamePhase]);

    // Move to next phase
    if (currentRound < rounds) {
      setGamePhase(PHASES.RANKING);
    } else {
      setGamePhase(PHASES.FINAL);
    }
  }, [currentRound, rounds, gamePhase]);

  // Handle moving to next round
  const handleNextRound = useCallback(() => {
    setCurrentRound(prev => prev + 1);
    setCurrentQuestionIndex(0);
    
    // Auto-select next category sequentially
    const allCategories = [...new Set(questions.map(q => q.category))];
    const nextCategory = allCategories[selectedCategories.length];
    
    if (nextCategory) {
      const roundQuestions = questions.filter(q => q.category === nextCategory);
      setCurrentQuestions(roundQuestions);
      setSelectedCategories(prev => [...prev, nextCategory]);
    }
    
    goToPhase(PHASES.QUESTION);
  }, [goToPhase, questions, selectedCategories]);

  // Handle finishing the game (from ranking to final)
  const handleFinish = useCallback(() => {
    goToPhase(PHASES.FINAL);
  }, [goToPhase]);

  // Handle going back to previous phase/question
  const goBack = useCallback(() => {
    if (gamePhase === PHASES.QUESTION && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (gamePhase === PHASES.ANSWER) {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(prev => prev - 1);
      } else {
        setCurrentQuestionIndex(currentQuestions.length - 1);
        const previousPhase = phaseHistory[phaseHistory.length - 1];
        setPhaseHistory(prev => prev.slice(0, -1));
        setGamePhase(previousPhase);
      }
    } else {
      if (phaseHistory.length === 0) return;
      const previousPhase = phaseHistory[phaseHistory.length - 1];
      setPhaseHistory(prev => prev.slice(0, -1));
      setGamePhase(previousPhase);
    }
  }, [gamePhase, currentQuestionIndex, currentQuestions.length, phaseHistory]);

  // Reset the entire game
  const resetGame = useCallback(() => {
    setTeams(DEFAULT_CONFIG.INITIAL_TEAMS);
    setCurrentRound(1);
    setRounds(DEFAULT_CONFIG.DEFAULT_ROUNDS);
    setPhaseHistory([]);
    setGamePhase(PHASES.SETUP);
    setSelectedCategories([]);
    setCurrentQuestionIndex(0);
  }, []);

  // Start the game (from setup)
  const startGame = useCallback((newTeams, numRounds) => {
    setTeams(newTeams);
    setRounds(numRounds);
    
    // Auto-select first category
    const allCategories = [...new Set(questions.map(q => q.category))];
    const firstCategory = allCategories[0];
    
    if (firstCategory) {
      const roundQuestions = questions.filter(q => q.category === firstCategory);
      setCurrentQuestions(roundQuestions);
      setSelectedCategories([firstCategory]);
      setCurrentQuestionIndex(0);
    }
    
    goToPhase(PHASES.QUESTION);
  }, [goToPhase, questions]);

  return {
    // State
    gamePhase,
    phaseHistory,
    teams,
    rounds,
    currentRound,
    currentQuestions,
    currentQuestionIndex,
    selectedCategories,
    questions,

    // Setters (for components that need direct access)
    setTeams,
    setRounds,
    setGamePhase,
    setPhaseHistory,
    setSelectedCategories,
    setCurrentQuestions,
    setCurrentQuestionIndex,

    // Action handlers
    handleNextQuestion,
    handleNextQuestionAnswer,
    handleSubmitScores,
    handleNextRound,
    handleFinish,
    goBack,
    resetGame,
    startGame,
  };
}
