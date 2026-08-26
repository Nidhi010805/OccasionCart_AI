# OccasionCart API

## Overview

OccasionCart API is the backend for **OccasionCart AI**, an agentic-commerce
application. Users will describe an occasion, outfit, budget, and
preferences, and an AI agent will build and modify a complete shopping cart,
then take an explicitly approved cart through Razorpay Test Mode checkout.

This repository currently contains only the **backend foundation** —
project structure, configuration, and infrastructure. No business logic has
been implemented yet.

## Current Status

**Foundation setup only. Business modules not implemented yet.**

## Tech Stack

- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic
- Pydantic
- Razorpay SDK
- Pytest

## Project Structure

```text
backend/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   │
│   ├── api/
│   │   ├── __init__.py
│   │   ├── router.py
│   │   ├── health.py
│   │   ├── products.py
│   │   ├── sessions.py
│   │   ├── carts.py
│   │   ├── approvals.py
│   │   ├── checkout.py
│   │   ├── payments.py
│   │   └── merchant.py
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── product.py
│   │   ├── shopping_session.py
│   │   ├── cart.py
│   │   ├── approval.py
│   │   ├── order.py
│   │   └── audit_event.py
│   │
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── common.py
│   │   ├── product.py
│   │   ├── shopping_session.py
│   │   ├── cart.py
│   │   ├── approval.py
│   │   ├── checkout.py
│   │   └── merchant.py
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── product_service.py
│   │   ├── session_service.py
│   │   ├── cart_service.py
│   │   ├── policy_service.py
│   │   ├── approval_service.py
│   │   ├── inventory_service.py
│   │   ├── checkout_service.py
│   │   ├── razorpay_service.py
│   │   ├── audit_service.py
│   │   └── analytics_service.py
│   │
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── exceptions.py
│   │   └── logging.py
│   │
│   └── utils/
│       ├── __init__.py
│       └── money.py
│
├── alembic/
│   ├── versions/
│   ├── env.py
│   ├── script.py.mako
│   └── README
│
├── scripts/
│   ├── __init__.py
│   └── seed_products.py
│
├── tests/
│   ├── __init__.py
│   ├── conftest.py
│   ├── test_health.py
│   └── test_money.py
│
├── .env
├── .env.example
├── .gitignore
├── alembic.ini
├── pyproject.toml
├── requirements.txt
├── requirements-dev.txt
├── pytest.ini
└── README.md
```

## Setup

### Clone/Open project

Open the `backend/` folder in VS Code.

### Create virtual environment

Windows:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

macOS/Linux:

```bash
python -m venv .venv
source .venv/bin/activate
```

### Install

```bash
pip install -r requirements-dev.txt
```

### Environment

```bash
copy .env.example .env
```

or:

```bash
cp .env.example .env
```

Then fill in `DATABASE_URL`, `RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET`
with your own values. Never commit real credentials.

### Run

```bash
uvicorn app.main:app --reload
```

### API Docs

```text
http://127.0.0.1:8000/docs
```

### ReDoc

```text
http://127.0.0.1:8000/redoc
```

### Health

```text
http://127.0.0.1:8000/api/v1/health
http://127.0.0.1:8000/api/v1/health/db
```

### Tests

```bash
pytest -v
```

### Formatting

```bash
ruff check .
black --check .
```

## Database

Set `DATABASE_URL` in your `.env` file to a PostgreSQL connection string,
for example:

```env
DATABASE_URL=postgresql+psycopg://user:password@localhost:5432/occasioncart
```

PostgreSQL (or a managed Postgres provider such as Supabase) will be used
for all persistence. SQLite is intentionally not supported, even as a
fallback — if `DATABASE_URL` is unset, database-dependent routes report
`not_configured` rather than silently using a different database engine.

Once models are defined, run Alembic migrations with:

```bash
alembic revision --autogenerate -m "description"
alembic upgrade head
```

## Planned Backend Modules

The following modules have file scaffolding in place but **no logic
implemented yet**:

- Products
- Shopping sessions
- Cart
- Policy engine
- Approval system
- Audit trail
- Razorpay checkout
- Merchant analytics
- Agent tools

These will be built out in future tasks.
