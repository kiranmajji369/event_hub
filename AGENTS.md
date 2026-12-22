# Event Hub
React/Vite frontend and Express API prototype. Keep database files under server/database. Phase 1 uses mock data; production authorization and transactions are future phases.
## Phase 4 boundaries

AI is server-only and disabled unless `AI_ENABLED=true` plus `OPENAI_API_KEY` are configured in the untracked server `.env`. AI receives only grounded event records for discovery. It cannot execute arbitrary SQL, book tickets, issue refunds, publish marketing, or expose secrets. Keep new AI code under `server/services/ai`, `server/ai`, and AI route modules; keep SQL under `server/database`.
## Phase 5 conventions

Use `server/database/migrations/002_phase5.sql` for advanced feature tables. New customer data must be authorized by `req.user.sub`; organizer reports must be scoped through the organizer relationship. Test payments, loyalty rewards, promotional credits, vouchers and subscriptions must remain clearly marked as development-only.
