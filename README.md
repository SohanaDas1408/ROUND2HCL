# Personalized Learning Path Recommender

## Overview
A full‑stack application that provides AI‑generated, personalized learning roadmaps based on a learner's goals, interests, and current skill level.

## Features
- Conversational UI where users type natural‑language learning goals.
- Backend service (FastAPI) calls an LLM (OpenAI) to generate a structured learning path.
- Frontend (React + Vite + MUI) displays the recommendation.
- Dockerised deployment with `docker-compose` for easy local/start‑up.
- Environment variable `OPENAI_API_KEY` for LLM access.

## Quick Start (Local)
```powershell
# 1. Clone / copy the repo and cd into the project folder
cd "C:/Users/SOHANA DAS/Downloads/ROUND2_HCL"

# 2. Create a .env file with your OpenAI key (already present, replace the placeholder)
notepad .env

# 3. Build and run the stack
docker compose up --build
```
The frontend will be reachable at <http://localhost:5173> and the API at <http://localhost:8000>.

## Project Structure
```
backend/
  app/
    __init__.py
    main.py
    router.py
    services.py
  requirements.txt
  Dockerfile
  tests/
    test_service.py
frontend/
  src/
    App.jsx
    main.jsx
  package.json
  vite.config.js
  Dockerfile
docker-compose.yml
.env            # OpenAI key
.docs/          # documentation (architecture, etc.)
```

## Extending the Project
- Add a real course catalog (JSON, database, or external API).
- Implement a learner profile store (SQL/NoSQL) to keep history.
- Enhance the LLM prompt for richer explanations and prerequisite mapping.
- Add authentication (OAuth, JWT) if you want multi‑user support.

## License
MIT (feel free to adapt and open‑source).
