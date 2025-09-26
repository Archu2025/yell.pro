# Chatbot Platform - Minimal Implementation (Assignment Deliverable)

This package contains a full-stack minimal Chatbot Platform:
- backend/ : Node.js + Express + MongoDB
- frontend/: React + Vite (simple UI)
- ARCHITECTURE.md : design explanation
- README files for each part.

## How to run locally
1. Start MongoDB (use Atlas or local)
2. Configure backend/.env using .env.example
3. From backend:
   ```
   npm install
   npm run dev
   ```
4. From frontend:
   ```
   npm install
   npm run dev
   ```
5. Open frontend at http://localhost:5173 and backend at http://localhost:4000

## Notes
- You must set OPENAI_API_KEY for chat to work.
- The code is intentionally minimal and commented for clarity. Use it as a base to extend.
