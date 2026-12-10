
import type { StockData } from "../../types/stock-data";

interface CompanyOverviewProps {
  stock: StockData;
}

function CompanyOverview({ stock }: CompanyOverviewProps) {
  return (
    <section className="company-overview">
      <h2>{stock.company_name}</h2>

      <p>Ticker: {stock.ticker}</p>

      <p>
        Current Price:{" "}
        {stock.current_price ?? "Unavailable"}
      </p>

      <p>
        Currency: {stock.currency ?? "Unavailable"}
      </p>

      <p>
        Sector: {stock.sector ?? "Unavailable"}
      </p>

      <p>
        Industry: {stock.industry ?? "Unavailable"}
      </p>
    </section>
  );
}

export default CompanyOverview;
