# Event Hub route audit

## Organizer dashboard audit

| Request | Method | Registration | Result |
|---|---|---|---|
| `/api/organizer/dashboard` | GET | `server/routes/organizer.js` | Protected; organizer-scoped |
| `/api/organizer/events` | GET | `server/routes/management.js` | Protected; organizer-scoped |
| `/api/organizer/bookings` | GET | `server/routes/organizer.js` | Protected; organizer-scoped |
| `/api/notifications` | GET | `server/routes/community.js` | Protected; user-scoped |
| `/api/admin/dashboard` | GET | `server/routes/adminDashboard.js` | Protected; admin-only |
| `/api/admin/payments` | GET | `server/routes/adminDashboard.js` | Protected; admin-only |
| `/api/admin/notifications` | GET | `server/routes/adminDashboard.js` | Protected; admin-only |

Unauthenticated requests correctly return `401`; they are not redirected or converted into fake success responses.

The organizer dashboard now uses an internal section navigator for supported workspace views and preserves the existing `/organizer/events/create` route. Restart the API and Vite processes after route changes so stale processes do not report old `404` responses.
