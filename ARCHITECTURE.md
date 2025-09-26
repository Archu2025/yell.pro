# Architecture & Design

## Overview
This minimal Chatbot Platform is a two-tier web application:
- Backend: Node.js + Express + MongoDB (Mongoose)
  - Authentication: JWT (stateless)
  - Models: User, Project, Prompt, Message
  - Routes: Auth, Project management, Chat
  - Chat route proxies messages to an LLM using the OpenAI Responses API.
- Frontend: React (Vite) simple SPA
  - Views: Register, Login, Dashboard (create/list projects), Chat

## Data Model
- User: {name, email, passwordHash}
- Project: {name, description, owner, prompts[]}
- Prompt: {title, content, project}
- Message: {project, role, content, timestamps}

## Security
- Passwords hashed with bcrypt
- JWT stored client-side (localStorage); send in Authorization header
- Do not commit real API keys to repo; use environment variables
- HTTPS is required in production

## Extensibility
- Add file uploads (OpenAI Files API) under /api/projects/:id/files
- Add analytics, usage limits, or rate-limiting middleware
- Swap LLM provider by changing chat route implementation

## Deployment
- Backend: host on Render/Heroku/Render, set environment variables
- Frontend: Vercel/Netlify; configure to point to backend URL

## Notes about OpenAI Responses API
- The backend uses `POST https://api.openai.com/v1/responses` with `model` and `input`.
- Response parsing is minimal; adapt according to returned structure of chosen model.
