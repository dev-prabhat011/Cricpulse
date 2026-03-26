export interface Match {
  id: string;
  team1: string;
  team2: string;
  team1Logo: string;
  team2Logo: string;
  status: 'upcoming' | 'live' | 'completed';
  time: string;
  venue: string;
}

export interface Prediction {
  id: string;
  matchId: string;
  userId: string;
  type: 'winner' | 'top_scorer' | 'total_runs' | 'wickets';
  value: string;
  points: number;
  status: 'pending' | 'correct' | 'incorrect';
}

export interface User {
  id: string;
  name: string;
  xp: number;
  level: number;
  badges: string[];
  rank: number;
  streak: number;
  streakInsuranceUsed: boolean;
  archetype?: 'Risk Taker' | 'Safe Predictor' | 'Death Over Specialist';
  loyaltyTeam?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
  completed: boolean;
}

export interface LiveUpdate {
  id: string;
  score: string;
  lastBall: string;
  predictionWindow: boolean;
  clutchMoment?: 'Powerplay' | 'Death Overs' | 'Wicket Fall';
  xpMultiplier: number;
  context: {
    batsmanStats: string;
    bowlerStats: string;
    last6Balls: string[];
    pitchType: string;
  };
  aiPrediction?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
}
