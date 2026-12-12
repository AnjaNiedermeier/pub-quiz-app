// Game phase constants
export const PHASES = {
  SETUP: "setup",
  QUESTION: "question",
  ANSWER: "answer",
  SCORE_INPUT: "scoreInput",
  RANKING: "ranking",
  FINAL: "final",
};

// Default game configuration
export const DEFAULT_CONFIG = {
  INITIAL_TEAMS: [
    { name: "Team 1", score: 0 },
    { name: "Team 2", score: 0 },
  ],
  DEFAULT_ROUNDS: 3,
  MIN_TEAMS: 1,
  MAX_TEAMS: 20,
  MIN_ROUNDS: 1,
  MAX_ROUNDS: 20,
};
