import { Match, MarketType } from './types';

// Helper to create dates relative to now
const addHours = (h: number) => new Date(new Date().getTime() + h * 60 * 60 * 1000).toISOString();

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    league: 'Ligue 1 Uber Eats',
    homeTeam: 'PSG',
    awayTeam: 'Marseille',
    startTime: addHours(2),
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm1_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'PSG', odds: 1.65 },
          { id: 'N', label: 'Draw', odds: 4.20 },
          { id: '2', label: 'OM', odds: 5.10 },
        ],
      },
      {
        id: 'm1_ou',
        type: MarketType.OVER_UNDER,
        outcomes: [
          { id: 'o', label: '+2.5 Goals', odds: 1.55 },
          { id: 'u', label: '-2.5 Goals', odds: 2.30 },
        ],
      },
    ],
  },
  {
    id: 'm2',
    league: 'Premier League',
    homeTeam: 'Manchester City',
    awayTeam: 'Liverpool',
    startTime: addHours(4),
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm2_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Man City', odds: 2.10 },
          { id: 'N', label: 'Draw', odds: 3.50 },
          { id: '2', label: 'Liverpool', odds: 3.20 },
        ],
      },
      {
        id: 'm2_ou',
        type: MarketType.OVER_UNDER,
        outcomes: [
          { id: 'o', label: '+2.5 Goals', odds: 1.70 },
          { id: 'u', label: '-2.5 Goals', odds: 2.05 },
        ],
      },
    ],
  },
  {
    id: 'm3',
    league: 'La Liga',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    startTime: addHours(24),
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm3_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Real Madrid', odds: 2.30 },
          { id: 'N', label: 'Draw', odds: 3.60 },
          { id: '2', label: 'Barcelona', odds: 2.90 },
        ],
      },
    ],
  },
  {
    id: 'm4',
    league: 'Serie A',
    homeTeam: 'Juventus',
    awayTeam: 'AC Milan',
    startTime: addHours(26),
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm4_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Juventus', odds: 2.50 },
          { id: 'N', label: 'Draw', odds: 3.10 },
          { id: '2', label: 'Milan', odds: 2.85 },
        ],
      },
    ],
  },
  {
    id: 'm5',
    league: 'Bundesliga',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Dortmund',
    startTime: addHours(48),
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm5_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Bayern', odds: 1.80 },
          { id: 'N', label: 'Draw', odds: 4.00 },
          { id: '2', label: 'Dortmund', odds: 4.50 },
        ],
      },
    ],
  },
  {
    id: 'm6',
    league: 'Premier League',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    startTime: addHours(72), // 3 days later
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm6_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Arsenal', odds: 1.95 },
          { id: 'N', label: 'Draw', odds: 3.40 },
          { id: '2', label: 'Chelsea', odds: 3.80 },
        ],
      },
    ],
  },
  {
    id: 'm7',
    league: 'Serie A',
    homeTeam: 'Inter Milan',
    awayTeam: 'AS Roma',
    startTime: addHours(96), // 4 days later
    status: 'SCHEDULED',
    markets: [
      {
        id: 'm7_1n2',
        type: MarketType.MATCH_WINNER,
        outcomes: [
          { id: '1', label: 'Inter', odds: 1.70 },
          { id: 'N', label: 'Draw', odds: 3.80 },
          { id: '2', label: 'Roma', odds: 4.60 },
        ],
      },
    ],
  },
];