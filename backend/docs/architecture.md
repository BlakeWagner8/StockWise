# Backend architecture

## Runtime shape

The backend is a synchronous FastAPI application. `app/main.py` creates the application, configures CORS for `http://localhost:5173` with GET methods, exposes a root welcome route, and includes the stock router under `/stocks`.

```text
app/api/routes/stocks.py
  -> app/services/stock_service.py
  -> app/data_providers/yahoo_finance.py
  -> yfinance
```

- **Routes** validate ticker and history query parameters, call services, and map outcomes to HTTP status codes.
- **Services** convert provider results into Pydantic response models and apply application-level checks (for example, rejecting missing company names or empty history).
- **Provider adapter** encapsulates `yfinance` calls and wraps provider exceptions as `MarketDataProviderError`.
- **Models** define the JSON response fields using Pydantic.

## Current data models

- `StockData`: ticker, company name, optional currency, price, sector, industry, market capitalization, P/E ratio, and dividend yield.
- `HistoricalPriceData`: timestamp, OHLC prices, optional adjusted close, and volume.

Provider values may be missing. `StockData` represents several provider fields as optional; the service requires a non-empty `longName` to consider a company record available. Historical rows are converted one at a time, with `NaN` adjusted close normalized to `None`.

## Provider and error boundary

The adapter uses `yfinance.Ticker(...).info` for company information and `.history(...)` for daily historical data with `auto_adjust=False`. Provider exceptions are wrapped in `MarketDataProviderError`; routes map that exception to 503 without exposing its underlying provider exception text.

The service raises `ValueError` for a missing company name or empty historical result; routes map these cases to 404. Request validation failures are handled by FastAPI as 422. Other exceptions are mapped to 500. See the [API contract](api.md) for exact paths and validation rules.

## Tests

The tests use FastAPI `TestClient` and monkeypatch service/provider boundaries. They cover route status/response behavior and service translation without depending on live Yahoo Finance responses.
