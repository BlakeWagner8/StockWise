
import { useState } from "react";
import type { FormEvent } from "react";
import TrendingTickers from "../components/home/TrendingTickers";
import MarketMovers from "../components/home/MarketMovers";
import TodaysNarratives from "../components/home/TodaysNarratives";

import type {
  TrendingStock,
  MarketMover,
  MarketNarrative,
} from "../types/home";

import type { Page } from "../types/navigation";

interface HomeProps {
  onAnalyzeTicker: (ticker: string) => void;
}

const trendingStocks: TrendingStock[] = [
  { ticker: "NVDA", name: "NVIDIA Corporation", price: "$142.85", change: "+2.34%", fairValue: "$155–$172", positive: true },
  { ticker: "AAPL", name: "Apple Inc.", price: "$237.49", change: "+0.82%", fairValue: "$220–$245", positive: true },
  { ticker: "MSFT", name: "Microsoft Corporation", price: "$415.32", change: "-0.64%", fairValue: "$430–$465", positive: false },
  { ticker: "AMZN", name: "Amazon.com, Inc.", price: "$218.94", change: "+1.15%", fairValue: "$225–$250", positive: true },
];

const marketMovers: MarketMover[] = [
  { ticker: "PLTR", name: "Palantir Technologies", price: "$78.42", change: "+8.62%", positive: true },
  { ticker: "AMD", name: "Advanced Micro Devices", price: "$121.30", change: "+5.18%", positive: true },
  { ticker: "SMCI", name: "Super Micro Computer", price: "$36.15", change: "-6.42%", positive: false },
  { ticker: "INTC", name: "Intel Corporation", price: "$24.87", change: "-4.31%", positive: false },
];

const narratives: MarketNarrative[] = [
  {
    category: "ECONOMY",
    time: "2 hours ago",
    title: "Markets assess the outlook for interest rates",
    summary: "Investors are weighing recent economic data and what it could mean for the Federal Reserve's next decisions.",
  },
  {
    category: "TECHNOLOGY",
    time: "4 hours ago",
    title: "AI infrastructure spending remains in focus",
    summary: "Large technology companies continue to invest heavily in data centers, chips, and supporting infrastructure.",
  },
  {
    category: "ENERGY",
    time: "Yesterday",
    title: "Energy markets respond to shifting supply expectations",
    summary: "Changing production forecasts and global demand expectations are influencing energy-sector sentiment.",
  },
];

function Home({ onAnalyzeTicker }: HomeProps) {
  const [ticker, setTicker] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanedTicker = ticker.trim();

    if (cleanedTicker) {
      onAnalyzeTicker(cleanedTicker);
    }
  }

  return (
    <main className="home-page">
          <section className="welcome-section">
            <div className="welcome-content">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                RESEARCH WITH CLARITY
              </div>
              <h1>Invest with<br /><span>understanding.</span></h1>
              <p className="welcome-description">
                Make sense of the market with transparent valuations,
                thoughtful analysis, and the information behind the numbers.
              </p>

              <form className="stock-search" onSubmit={handleSearch}>
                <span className="search-icon">⌕</span>
                <input
                  type="text"
                  value={ticker}
                  onChange={(event) => setTicker(event.target.value)}
                  placeholder="Search a company or ticker..."
                  aria-label="Search a company or ticker"
                />
                <button type="submit">Analyze stock <span>→</span></button>
              </form>
              <p className="search-hint">Start with a ticker symbol, such as AAPL or MSFT.</p>
            </div>

            <div className="welcome-decoration" aria-hidden="true">
              <div className="decoration-orbit orbit-one" />
              <div className="decoration-orbit orbit-two" />
              <div className="decoration-center">
                <span className="decoration-symbol">S</span>
                <span className="decoration-caption">A clearer view<br />of investing</span>
              </div>
              <span className="decoration-dot dot-one" />
              <span className="decoration-dot dot-two" />
              <span className="decoration-dot dot-three" />
            </div>
          </section>

          <section className="market-overview">
            <div className="section-heading">
              <div>
                <div className="eyebrow">THE MARKET AT A GLANCE</div>
                <h2>Explore the market</h2>
              </div>
              <span className="preview-label">Preview data</span>
            </div>

            <TrendingTickers
                stocks={trendingStocks}
                onSelectTicker={onAnalyzeTicker}
            />

            <div className="market-lower-grid">
                <MarketMovers
                    stocks={marketMovers}
                    onSelectTicker={onAnalyzeTicker}
                />

                <TodaysNarratives narratives={narratives} />
            </div>
          </section>

          <footer className="site-footer">
            <span className="footer-brand">StockWise</span>
            <span>Clearer thinking. More informed investing.</span>
          </footer>
    </main>
  );
}

export default Home;
