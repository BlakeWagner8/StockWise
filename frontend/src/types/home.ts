export interface TrendingStock {
  ticker: string;
  name: string;
  price: string;
  change: string;
  fairValue: string;
  positive: boolean;
}

export interface MarketMover {
  ticker: string;
  name: string;
  price: string;
  change: string;
  positive: boolean;
}

export interface MarketNarrative {
  category: string;
  time: string;
  title: string;
  summary: string;
}