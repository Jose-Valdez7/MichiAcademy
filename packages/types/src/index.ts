export interface JwtPayload {
  sub: string;
  iat?: number;
  exp?: number;
}

export interface RankingEntry {
  userId: string;
  score: number;
  updatedAt: string;
}



