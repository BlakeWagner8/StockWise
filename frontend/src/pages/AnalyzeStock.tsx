import { useCallback, useEffect, useState } from "react";

import { getStock, getHistoricalPrices } from "../services/stockApi";

import type { StockData, HistoricalPriceData } from "../types/stock-data";

import CompanyOverview from "../components/analyze/CompanyOverview";
import HistoricalPriceChart, {
  type HistoricalPeriod,
} from "../components/analyze/HistoricalPriceChart";

interface AnalyzeStockProps {
  initialTicker: string;
}

function AnalyzeStock({ initialTicker }: AnalyzeStockProps) {
  const [ticker, setTicker] = useState("");
  const [stock, setStock] = useState<StockData | null>(null);
  const [historicalPrices, setHistoricalPrices] = useState<
    HistoricalPriceData[]
  >([]);

  const [period, setPeriod] = useState<HistoricalPeriod>("1y");

  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const loadHistoricalPrices = useCallback(
    async (stockTicker: string, selectedPeriod: HistoricalPeriod) => {
      setHistoryLoading(true);
      setHistoryError(null);

      try {
        const result = await getHistoricalPrices(stockTicker, selectedPeriod);

        setHistoricalPrices(result);
      } catch (err) {
        setHistoricalPrices([]);

        setHistoryError(
          err instanceof Error
            ? err.message
            : "Unable to retrieve historical prices.",
        );
      } finally {
        setHistoryLoading(false);
      }
    },
    [],
  );

  const searchStock = useCallback(
    async (stockTicker: string, selectedPeriod: HistoricalPeriod) => {
      const normalizedTicker = stockTicker.trim().toUpperCase();

      if (!normalizedTicker) {
        setError("Please enter a stock ticker.");
        return;
      }

      if (!/^[A-Z0-9.^=-]{1,15}$/.test(normalizedTicker)) {
        setError("Please enter a valid stock ticker.");
        return;
      }

      setLoading(true);
      setError(null);
      setStock(null);
      setHistoricalPrices([]);
      setHistoryError(null);

      try {
        const result = await getStock(normalizedTicker);

        setStock(result);
        setTicker(normalizedTicker);

        await loadHistoricalPrices(normalizedTicker, selectedPeriod);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred.",
        );
      } finally {
        setLoading(false);
      }
    },
    [loadHistoricalPrices],
  );

  useEffect(() => {
    if (initialTicker) {
      setTicker(initialTicker);
      void searchStock(initialTicker, "1y");
    }
  }, [initialTicker, searchStock]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchStock(ticker, period);
  }

  async function handlePeriodChange(selectedPeriod: HistoricalPeriod) {
    setPeriod(selectedPeriod);

    if (stock) {
      await loadHistoricalPrices(stock.ticker, selectedPeriod);
    }
  }

  return (
    <main>
      <h1>Analyze a Stock</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter a ticker (e.g. MSFT)"
          value={ticker}
          onChange={(event) => setTicker(event.target.value.toUpperCase())}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      {stock && (
        <>
          <CompanyOverview stock={stock} />

          <HistoricalPriceChart
            historicalPrices={historicalPrices}
            period={period}
            loading={historyLoading}
            error={historyError}
            onPeriodChange={handlePeriodChange}
          />
        </>
      )}
    </main>
  );
}

export default AnalyzeStock;
