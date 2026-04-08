export interface Rider {
  id: number;
  riderName: string;
  totalRaces: number;
  totalWins: number;
  totalPodiums: number;
  winPercentage: number;
  podiumPercentage: number;
}

export interface SummaryResponse {
  totalRiders: number;
  averageWinPercentage: number;
  averagePodiumPercentage: number;
  dominantRiders: number;
}

export interface CompareResult {
    winner: string;
    difference: number;
}