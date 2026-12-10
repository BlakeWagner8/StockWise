
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { HistoricalPriceData } from "../../types/stock-data";

const periods = ["1mo", "3mo", "6mo", "1y", "5y"] as const;

export type HistoricalPeriod = (typeof periods)[number];

interface HistoricalPriceChartProps {
  historicalPrices: HistoricalPriceData[];
  period: HistoricalPeriod;
  loading: boolean;
  error: string | null;
  onPeriodChange: (period: HistoricalPeriod) => void;
}

function HistoricalPriceChart({
  historicalPrices,
  period,
  loading,
  error,
  onPeriodChange,
}: HistoricalPriceChartProps) {
  return (
    <section className="historical-price-section">
      <h2>Historical Prices</h2>

      <div>
        {periods.map((option) => (
          <button
            key={option}
            onClick={() => onPeriodChange(option)}
            disabled={loading}
            aria-pressed={period === option}
          >
            {option}
          </button>
        ))}
      </div>

      {loading && <p>Loading historical prices...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && historicalPrices.length > 0 && (
        <div style={{ width: "100%", height: 350 }}>
          <ResponsiveContainer>
            <LineChart
              data={historicalPrices}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="date"
                tickFormatter={(value) =>
                  typeof value === "string" ||
                  typeof value === "number"
                    ? new Date(value).toLocaleDateString()
                    : ""
                }
              />

              <YAxis domain={["auto", "auto"]} />

              <Tooltip
                labelFormatter={(value) =>
                  typeof value === "string" ||
                  typeof value === "number"
                    ? new Date(value).toLocaleDateString()
                    : ""
                }
              />

              <Line
                type="monotone"
                dataKey="close"
                stroke="#2563eb"
                dot={false}
                name="Closing Price"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {!loading && !error && historicalPrices.length === 0 && (
        <p>No historical price data available.</p>
      )}
    </section>
  );
}

export default HistoricalPriceChart;
