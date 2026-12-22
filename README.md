# Event Hub

Discover. Book. Experience.

Run `npm run install:all`, then `npm run dev` from the root. Frontend: http://localhost:3000. API health: http://localhost:5000/api/health. Phase 1 uses mock data and simulated payments. Import `server/database/schema.sql` and `seed.sql` manually in XAMPP when ready.
## Phase 4 AI setup

AI is disabled by default. To enable server-side AI, copy/update `server/.env` (never commit it):

```env
AI_ENABLED=true
AI_PROVIDER=openai
OPENAI_API_KEY=your_api_key_here
OPENAI_TEXT_MODEL=gpt-4o-mini
OPENAI_IMAGE_MODEL=gpt-image-2.5-sunburst
AI_MAX_OUTPUT_TOKENS=1500
AI_REQUEST_TIMEOUT_MS=30000
AI_DAILY_REQUEST_LIMIT=50
AI_IMAGE_DAILY_LIMIT=5
AI_MONTHLY_BUDGET_USD=20
```

The key is never sent to React. If AI is disabled or the key is missing, normal Event Hub features continue working and AI endpoints return a configuration message. Apply the AI migration with `npm run db:migrate`; use `npm run db:seed` for reference data. Start with `npm run dev`.

Implemented AI endpoints include `/api/ai/status`, `/api/ai/chat`, `/api/ai/recommendations`, conversation history/deletion, feedback, organizer content/poster/marketing drafts, and admin usage/settings. AI-generated marketing and poster results are drafts and require human approval.
## Phase 5 local completion

The Phase 5 migration is `server/database/migrations/002_phase5.sql` and is applied with:

```powershell
npm run db:migrate
npm run db:seed
```

Added local development APIs for reviews, loyalty, referrals, waitlists, notifications, support tickets, reports, admin settings, organizer plans and subscription data. Test-mode rewards and subscription records are not cash instruments and do not enable live payments.

The frontend now includes PWA metadata, a production service worker and static-asset offline fallback. API responses, booking details, payment information, QR tokens and authenticated data are intentionally not cached.
## Local demo accounts

`npm run demo:accounts` requires these process environment variables and never stores the passwords in source control:

```powershell
$env:DEMO_CUSTOMER_EMAIL="customer@eventhub.local"
$env:DEMO_CUSTOMER_PASSWORD="EventHub@User123"
$env:DEMO_ORGANIZER_EMAIL="organizer@eventhub.local"
$env:DEMO_ORGANIZER_PASSWORD="EventHub@Org123"
$env:DEMO_ADMIN_EMAIL="admin@eventhub.local"
$env:DEMO_ADMIN_PASSWORD="EventHub@Admin123"
$env:DEMO_STAFF_EMAIL="staff@eventhub.local"
$env:DEMO_STAFF_PASSWORD="EventHub@Staff123"
npm run demo:accounts
```

The accounts are development-only. Demo organizer approval and staff membership are created repeatably. Never use these credentials outside local development.
