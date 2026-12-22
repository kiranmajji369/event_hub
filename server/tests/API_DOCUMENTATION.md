# API Documentation

Public: `GET /api/health`, `GET /api/ai/status`, `GET /api/events`, `GET /api/categories`, `GET /api/cities`.

Authentication: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/refresh`, `GET /api/auth/me`.

Customer: reviews, loyalty, referrals, waitlists, notifications, support tickets and reports are under `/api/events`, `/api/loyalty`, `/api/referrals`, `/api/waitlists`, `/api/notifications`, `/api/support` and `/api/reports/customer`.

Organizer/admin: event management, AI drafts, reports, support management, system settings and admin AI usage are protected by JWT role middleware.

AI: `POST /api/ai/chat`, conversation history/deletion, recommendations and feedback. Organizer AI endpoints create editable drafts only. AI cannot book, refund, publish or execute SQL.
