export enum MarketType {
  MATCH_WINNER = 'Match Result',
  DOUBLE_CHANCE = 'Double Chance',
  OVER_UNDER = 'Over/Under 2.5 Goals',
  CORRECT_SCORE = 'Correct Score',
  HT_RESULT = 'Halftime Result',
  GOALSCORER = 'Anytime Goalscorer',
  BOTH_TEAMS_SCORE = 'Both Teams to Score'
}

export interface Outcome {
  id: string;
  label: string;
  odds: number;
}

export interface Market {
  id: string;
  type: MarketType;
  outcomes: Outcome[];
}

export interface Match {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  startTime: string; // Changed to string for easier serialization from API
  status: 'SCHEDULED' | 'LIVE' | 'FINISHED' | 'HT' | 'FT';
  minute?: string; // e.g., "45+2'"
  score?: { 
    home: number; 
    away: number; 
  };
  markets: Market[];
}

export interface Selection {
  matchId: string;
  matchTitle: string;
  marketType: MarketType;
  outcomeId: string;
  outcomeLabel: string;
  odds: number;
}

export interface Bet {
  id: string;
  selections: Selection[];
  stake: number;
  totalOdds: number;
  potentialReturn: number;
  status: 'pending' | 'won' | 'lost';
  placedAt: Date;
  type: 'single' | 'combined';
}

export interface UserState {
  balance: number;
  openBets: Bet[];
  history: Bet[];
  lastClaimDate?: string; // ISO Date string YYYY-MM-DD
  dailyClaimedAmount: number;
}