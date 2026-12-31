import type { MarketMover } from "../../types/home";

interface MarketMoversProps {
  stocks: MarketMover[];
  onSelectTicker: (ticker: string) => void;
}

function MarketMovers({ stocks, onSelectTicker }: MarketMoversProps) {
  return (
    <section className="content-panel movers-panel">
      <div className="panel-heading">
        <div>
          <h3>Market movers</h3>
          <p>Notable price movements</p>
        </div>
        <span className="panel-icon">↗</span>
      </div>

      <div className="movers-columns">
        <div className="mover-group">
          <div className="mover-label positive-label">Top gainers</div>

          {stocks
            .filter((stock) => stock.positive)
            .map((stock) => (
              <button
                type="button"
                className="mover-row"
                key={stock.ticker}
                onClick={() => onSelectTicker(stock.ticker)}
              >
                <div>
                  <strong>{stock.ticker}</strong>
                  <span>{stock.name}</span>
                </div>
                <div className="mover-values">
                  <strong>{stock.price}</strong>
                  <span className="positive">{stock.change}</span>
                </div>
              </button>
            ))}
        </div>

        <div className="mover-group">
          <div className="mover-label negative-label">Top decliners</div>

          {stocks
            .filter((stock) => !stock.positive)
            .map((stock) => (
              <button
                type="button"
                className="mover-row"
                key={stock.ticker}
                onClick={() => onSelectTicker(stock.ticker)}
              >
                <div>
                  <strong>{stock.ticker}</strong>
                  <span>{stock.name}</span>
                </div>
                <div className="mover-values">
                  <strong>{stock.price}</strong>
                  <span className="negative">{stock.change}</span>
                </div>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}

export default MarketMovers;
