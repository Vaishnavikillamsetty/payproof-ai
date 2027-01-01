# PayProof AI

Helps a reviewer decide disputed payments. It collects the evidence for a case, checks it with fixed rules and AI, and leaves the decision to a person.

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)

**Live page:** https://payproof-frontend.vercel.app
The case server was offline when this was last checked, so cases may not load. If the database stops, the server now stays up and `/health` says so.

Built for the Razorpay AI Buildathon.

## How it works

```mermaid
flowchart LR
    C["Dispute<br/>opened"] --> E["Collect evidence<br/>payment, delivery,<br/>OTP, messages"]
    E --> R["Rule checks<br/>find contradictions"]
    R --> A["AI checks<br/>the claim"]
    A --> H{"Human<br/>review"}
    H -- "approve or contest" --> D["Decision<br/>recorded"]
    H -- "more evidence" --> E
    H -- "escalate" --> X["Escalated"]
```

Every step is written to an audit log. The AI only suggests an action, and a case is never resolved without a person.

## Features

- Evidence completeness score from 0 to 100
- Rules for cases such as amount mismatches, conflicting OTP records, or a "not received" claim on a delivered order
- AI recommendation with a confidence score, and a rule-based backup when the AI is unavailable
- Signature checks on Razorpay webhooks
- Case history, audit log and a metrics page

## Run it locally

You need Python (tested with 3.10), [Node.js](https://nodejs.org/) 22 and [PostgreSQL](https://www.postgresql.org/) with an empty database named `payproof`.

**1. Start the API** at http://localhost:8000

```bash
git clone https://github.com/Vaishnavikillamsetty/payproof-ai.git
cd payproof-ai/payproof-backend
python -m venv venv
```

Activate the environment with `venv\Scripts\activate` on Windows, or `source venv/bin/activate` on macOS and Linux. Then:

```bash
pip install -r requirements.txt
cp .env.example .env
```

Put your PostgreSQL password in `DATABASE_URL` in `.env`. Create the tables and sample data, then start the server:

```bash
python -m app.db.init_db
uvicorn app.main:app --reload
```

**2. Start the website** in a second terminal, from the project folder. It opens at http://localhost:5173

```bash
cd payproof-frontend
npm install
npm run dev
```

With `MOCK_VERIFIER=true`, the default, it runs without an AI key. To use real AI, set it to `false` and add `OPENROUTER_API_KEY`.

## Settings

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL address. Addresses starting `postgres://`, `postgresql://` or `postgresql+psycopg://` all work |
| `MOCK_VERIFIER` | `true` uses fixed rules instead of AI |
| `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` | Needed for real AI analysis |
| `CORS_ORIGINS` | Websites that may call the API |
| `INTERNAL_ADMIN_TOKEN` | Turns on the webhook retry endpoint |
| `RAZORPAY_MODE` | `demo` uses simulated payments. `live` needs the `RAZORPAY_*` keys |
| `VITE_API_URL` | Website setting: the API's address when hosted |

## Tests

There are 92 backend tests and 10 frontend tests. The backend tests need a PostgreSQL database, so use a separate one for testing.

```bash
cd payproof-backend
pytest

cd ../payproof-frontend
npm test
```

## Current limits

Payment records are simulated, and reviewers do not have accounts yet. Use it as a demo, not with real customer data.

## Author

Built by [Vaishnavi Killamsetty](https://github.com/Vaishnavikillamsetty). Released under the [MIT License](LICENSE).
