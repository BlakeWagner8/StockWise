# Backend development

## Setup and run

From the repository root in PowerShell:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The install step is needed when setting up the environment or when dependencies change. The API is served at `http://127.0.0.1:8000`; interactive OpenAPI docs are at `/docs`.

## Test

Run the backend test suite from `backend`:

```powershell
python -m pytest
```

Tests live in `tests/`. Use `TestClient` for route behavior and monkeypatch provider/service functions so tests do not depend on network availability.

## Source layout

- `app/api/routes` contains HTTP path operations, request validation, and status mapping.
- `app/services` contains company and historical-price data shaping.
- `app/data_providers` contains the `yfinance` adapter and provider exception translation.
- `app/models` contains Pydantic response models.

See the [API contract](api.md) for the current paths, parameters, responses, and status codes.
