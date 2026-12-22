# Test Cases

| ID | Area | Expected result |
|---|---|---|
| UNIT-001 | AI query parsing | City, category and budget are extracted without SQL execution |
| SEC-001 | Prompt guardrail | SQL-like and secret requests are not executed |
| API-001 | Health | `/api/health` returns server and database status |
| API-002 | AI status | `/api/ai/status` does not expose API keys |
| DB-001 | Migration | Re-running migrations is safe |
| BUILD-001 | Frontend | Vite production build succeeds |
| E2E-001 | Browser journey | Blocked until Playwright and isolated fixtures are configured |
| PAY-001 | Payments | Live payment is not enabled; manual simulator coverage required |
