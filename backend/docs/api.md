# Backend API

Base URL for local development: `http://127.0.0.1:8000`.

The API provides company profile and historical price data. FastAPI's generated interactive documentation is available at `/docs`.

## Status codes

| Status | Meaning in this API |
| --- | --- |
| 200 | Request succeeded. |
| 404 | Company profile is unavailable or no historical rows were returned. |
| 422 | Path/query value is invalid or history date parameters conflict. |
| 503 | The external market-data provider failed. |
| 500 | An unexpected application error occurred. |

## `GET /`

Returns a simple health/welcome payload:

```json
{"message": "Welcome to StockWise!"}
```

## `GET /stocks/{ticker}`

Returns company information. The ticker is normalized to uppercase. It must contain 1 to 15 characters matching `[A-Za-z0-9.^=-]+`.

Successful response fields:

| Field | Type | Notes |
| --- | --- | --- |
| `ticker` | string | Uppercase requested ticker. |
| `company_name` | string | Required; missing provider `longName` becomes 404. |
| `currency` | string or null | Provider currency. |
| `current_price` | number or null | Provider `currentPrice`. |
| `sector` | string or null | Provider sector. |
| `industry` | string or null | Provider industry. |
| `market_cap` | number or null | Provider market capitalization. |
| `pe_ratio` | number or null | Provider trailing P/E. |
| `dividend_yield` | number or null | Provider dividend yield. |

## `GET /stocks/{ticker}/history`

Returns a JSON array of daily price records. The ticker validation is the same as for the profile endpoint.

Query options:

| Parameter | Type | Default | Accepted values / behavior |
| --- | --- | --- | --- |
| `period` | string | `1y` | `1d`, `5d`, `1mo`, `3mo`, `6mo`, `1y`, `2y`, `5y`, `10y`, `ytd`, or `max`. |
| `start` | datetime | Not set | Must be supplied together with `end`. |
| `end` | datetime | Not set | Must be supplied together with `start`; start must precede end. |

`period` cannot be combined with `start` and `end`. If explicit dates are supplied, the route passes `period=None` to the service. Datetime parsing and the period pattern are validated by FastAPI and result in 422 on invalid input.

Each successful item has this shape:

```json
{
  "date": "2026-11-05T00:00:00",
  "open": 100.0,
  "high": 105.0,
  "low": 99.0,
  "close": 103.0,
  "adjusted_close": 103.0,
  "volume": 1000000
}
```

`adjusted_close` may be `null` when the provider has no adjusted close value. An empty provider history is mapped to 404.

## Error response shape

FastAPI errors use a JSON object with a `detail` field. Validation errors may contain a structured list in `detail`; the route's provider and application error responses use a string. Provider failures return a generic provider-unavailable message. Unexpected application errors return 500.

