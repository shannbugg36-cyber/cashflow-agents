# AI Sales Agent Core

This is the core platform for the CashFlow Agents AI sales agent.

## Project Structure

- `main.py`: Entry point for the FastAPI application.
- `app/`: Main application package.
    - `api/v1/`: API endpoints version 1.
    - `core/`: Core configuration and settings.
    - `models/`: Data models (SQLAlchemy, Pydantic).
    - `services/`: Business logic and external integrations.
        - `prospecting.py`: Lead discovery logic.
        - `outreach/`: Multi-channel outreach (Email, LinkedIn, SMS).
        - `sequences.py`: Automation and follow-up sequences.
        - `booking.py`: Calendar and meeting booking integration.
    - `schemas/`: Pydantic schemas for request/response validation.

## Getting Started

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the development server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

## Development Roadmap

- [x] Lead prospecting integration (CSV import implemented)
- [x] Email outreach (Structure and personalization stub implemented)
- [x] Sequence engine with delay logic (Core orchestration implemented)
- [x] LinkedIn automation (Implemented connection requests, messaging, and scraping)
- [x] SMS integration (Implemented via Twilio with mock fallback)
- [x] Meeting booking (Stubbed)
- [x] Agent/Client Config (Service implemented)
