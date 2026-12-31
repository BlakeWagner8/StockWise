# Frontend architecture

## Runtime and navigation

The frontend is a React + TypeScript single-page application built with Vite. `main.tsx` mounts `App` under React `StrictMode`. `App` owns the current page and selected ticker and renders the shared `Header` plus the selected page.

Navigation is currently local component state rather than a URL router. `Page` lists Home, Analyze, Market Buzz, Learn, Stock Discovery, Intelligent Discovery, Journal, and Profile. Home and Analyze render dedicated page components; the other selections render a shared placeholder. Navigating to Analyze directly clears the selected ticker; choosing a ticker from Home opens Analyze with that ticker.

## Current pages and data flow

### Home

`Home` owns the search field and currently defines static preview arrays for trending tickers, market movers, and narratives. The preview values are explicitly labeled in the UI and are not fetched from the API. Ticker cards/mover rows and the search form call the `onAnalyzeTicker` callback.

### Analyze

`AnalyzeStock` validates/normalizes the ticker in the browser, requests company data, and then requests historical prices. It tracks profile loading/errors separately from history loading/errors. Changing the chart period requests history again for the current ticker.

`stockApi.ts` is the HTTP boundary and currently calls `http://127.0.0.1:8000`. It extracts FastAPI `detail` values, including validation lists, and falls back to readable client messages when a response has no usable detail.

The chart uses Recharts and plots `close` prices. Available UI periods are `1mo`, `3mo`, `6mo`, `1y`, and `5y` (a subset of backend-supported periods).

## Component responsibilities

- `components/layout/Header.tsx`: brand, responsive menu, and page navigation callbacks.
- `components/home/*`: presentation of Home preview datasets supplied by `Home`.
- `components/analyze/CompanyOverview.tsx`: profile summary.
- `components/analyze/HistoricalPriceChart.tsx`: period controls, loading/error/empty states, and closing-price chart.
- `types/*`: shared frontend page and API/view model definitions.
- `services/stockApi.ts`: backend requests and API error extraction.

## Visual system

Global tokens and reset/accessibility basics live in `index.css`; page and responsive styles live in `App.css`. The established palette uses deep forest, sage, warm ivory, and neutral surfaces, with distinct positive/negative colors. The styles include focus-visible states and responsive layouts. The Analyze view displays loading, error, and empty states for historical prices.

## Current API type definitions

The frontend `StockData` interface includes ticker, company name, currency, current price, sector, and industry. `HistoricalPriceData` includes the OHLC values, date, volume, and optional `adjustedClose`; the backend JSON field is named `adjusted_close`. The historical chart reads the `close` field.
