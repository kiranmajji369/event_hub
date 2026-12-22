# Event Hub backend error report

Date: 2026-12-18

## Result

No unexpected HTTP 500 was reproducible against the current backend. The database is reachable, the organizer SQL matches the live schema, and the authenticated organizer and admin dashboard requests completed successfully.

## Environment and database evidence

- Backend: `localhost:5000` configuration, tested on an isolated local API instance at port `5104` to avoid the already-running development process.
- Database: `event_hub_db` on `127.0.0.1:3306`.
- `npm run db:check`: passed with `{"database":"event_hub_db","connected":true}`.
- `SELECT 1`: passed through the mysql2 pool.
- Live schema inspection found the required tables and columns, including:
  - `organizers(id,user_id,name,status)`
  - `events(id,organizer_id,...,start_at,end_at,price,status)`
  - `bookings(id,user_id,event_id,total_amount,status,booking_code,created_at)`
  - `booking_items(booking_id,quantity,unit_price)`
  - `event_seats(session_id,seat_id,status,price)`
  - `notifications(id,user_id,title,message,is_read,created_at)`

No table was dropped and no database migration was required.

## Authenticated API results

Using a signed token for an existing organizer relationship:

| Request | Result |
|---|---:|
| `GET /api/organizer/dashboard` | 200 |
| `GET /api/organizer/notifications` | 200 |
| `GET /api/organizer/payments` | 200 |
| `GET /api/organizer/events` | 200 |
| `GET /api/organizer/bookings` | 200 |
| `GET /api/bookings/:bookingCode/ticket` | 200, QR data returned |

Using an existing admin relationship:

| Request | Result |
|---|---:|
| `GET /api/admin/dashboard` | 200 |
| `GET /api/admin/dashboard/charts` | 200 |
| `GET /api/admin/notifications` | 200 |
| `GET /api/admin/payments` | 200 |

`GET /api/admin/dashboard` without a token returned 401 `Session expired` in the smoke test. This is an authentication result, not a backend failure.

## 500 investigation

No failed URL, SQL exception, controller line, or stack trace could be recorded because no 500 occurred during the reproducible API tests. The centralized Express error handler already logs `[METHOD URL]` plus the server-side error object and returns status 500 for unhandled exceptions.

If the browser still reports 500, capture the matching backend terminal entry. The browser status alone is insufficient to identify the controller or SQL line, and requests made to an old server process can continue serving stale code.

## Verification

Passed:

- `npm run db:check`
- `npm run lint`
- `npm run test:unit`
- `npm run test:api`
- `npm run test:security`
- `npm run build`
- `npm run verify:local`

Browser E2E was not executed because Playwright is not installed. Authenticated login journeys also require the configured demo passwords, which are not present in `server/.env`.

## Remaining items

- The reported 500 remains unconfirmed until the exact browser request and corresponding backend stack trace are captured.
- HTTP 401/403 responses are expected for missing or insufficient authentication and should not be converted to 200 or 500.

## Runtime correction

During continued verification, the frontend Vite proxy was configured for port 5000 while no backend process was listening there; only the temporary diagnostic process on port 5104 was active. Starting the normal root command restored the expected path:

- `GET http://localhost:5000/api/health`: 200, database `ok`
- `GET http://localhost:3000/api/health`: 200 through the Vite proxy, database `ok`

This was a local runtime/process issue, not a database schema failure. Ensure only one backend process owns port 5000 and restart with `npm run dev` from the repository root.
