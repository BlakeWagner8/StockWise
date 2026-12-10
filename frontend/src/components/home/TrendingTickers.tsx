
import type { TrendingStock } from "../../types/home";

interface TrendingTickersProps {
  stocks: TrendingStock[];
  onSelectTicker: (ticker: string) => void;
}

function TrendingTickers({
  stocks,
  onSelectTicker,
}: TrendingTickersProps) {
  return (
    <section className="trending-section">
      <div className="subsection-heading">
        <div>
          <h3>Trending tickers</h3>
          <p>Companies investors are watching</p>
        </div>
        <button className="text-link">
          Explore stocks <span>→</span>
        </button>
      </div>

      <div className="ticker-grid">
        {stocks.map((stock) => (
          <button
            className="ticker-card"
            key={stock.ticker}
            onClick={() => onSelectTicker(stock.ticker)}
          >
            <div className="ticker-card-top">
              <div className="ticker-avatar">
                {stock.ticker.slice(0, 1)}
              </div>
              <span
                className={`stock-change ${
                  stock.positive ? "positive" : "negative"
                }`}
              >
                {stock.change}
              </span>
            </div>

            <div className="ticker-symbol">{stock.ticker}</div>
            <div className="ticker-company">{stock.name}</div>
            <div className="ticker-price">{stock.price}</div>

            <div className="fair-value">
              <span>StockWise fair value</span>
              <strong>{stock.fairValue}</strong>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default TrendingTickers;
