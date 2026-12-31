# Local development

## Prerequisites

- Python with a virtual environment for the backend.
- Node.js and npm for the frontend.

## Run the application

Open two terminals from the repository root.

### Backend

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

If the virtual environment has not been created or its packages are missing, create/activate it and install the pinned backend requirements:

```powershell
python -m pip install -r requirements.txt
```

The API listens on `http://127.0.0.1:8000`. FastAPI's interactive API documentation is available at `http://127.0.0.1:8000/docs`.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Vite serves the frontend at `http://localhost:5173` by default. The current API client targets `http://127.0.0.1:8000`; the backend CORS allowlist is configured for the Vite origin.

## Validation

Run backend tests from `backend`:

```powershell
python -m pytest
```

Run frontend checks from `frontend`:

```powershell
npm run build
npm run lint
```

Use the [backend development guide](../backend/docs/development.md) and [frontend development guide](../frontend/docs/development.md) for project-specific details.