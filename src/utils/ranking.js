/**
 * Calculate ranks for teams, handling ties correctly.
 * Teams with the same score get the same rank.
 * 
 * @param {Array<{name: string, score: number}>} teams - Array of team objects
 * @returns {Array<{name: string, score: number, rank: number}>} - Sorted teams with rank property
 * 
 * @example
 * // Input: [{name: "A", score: 10}, {name: "B", score: 10}, {name: "C", score: 5}]
 * // Output: [{name: "A", score: 10, rank: 1}, {name: "B", score: 10, rank: 1}, {name: "C", score: 5, rank: 3}]
 */
export function calculateRanks(teams) {
  // Sort by descending score
  const sorted = [...teams].sort((a, b) => b.score - a.score);
  
  let currentRank = 1;
  
  return sorted.map((team, index) => {
    // If not first team and score differs from previous, update rank
    if (index > 0 && team.score < sorted[index - 1].score) {
      currentRank = index + 1;
    }
    
    return {
      ...team,
      rank: currentRank,
    };
  });
}

/**
 * Check if there's a tie for first place
 * @param {Array<{name: string, score: number, rank: number}>} rankedTeams 
 * @returns {boolean}
 */
export function hasTieForFirst(rankedTeams) {
  const firstPlaceTeams = rankedTeams.filter(t => t.rank === 1);
  return firstPlaceTeams.length > 1;
}

/**
 * Get teams that are tied for first place
 * @param {Array<{name: string, score: number, rank: number}>} rankedTeams 
 * @returns {Array<{name: string, score: number, rank: number}>}
 */
export function getFirstPlaceTies(rankedTeams) {
  return rankedTeams.filter(t => t.rank === 1);
}
