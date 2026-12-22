# Critical Bug Fix Report

## BUG-001 Login button

Root cause: the header `Sign in` link pointed to `/profile`, while the public login route is `/login`.

Fix: header now links to `/login`; the route is public and renders the login form.

## BUG-002 Login behavior

Root cause: the form always navigated to a generic profile placeholder after login.

Fix: the form calls `/api/auth/login`, stores the access token in the API client, and redirects by backend role: admin, organizer, staff or customer.

Demo login verification returned HTTP 200 for all four local accounts with the correct role.

## BUG-003 Search and filters

Root cause: the events page filtered only one category and the search bar did not submit a query.

Fix: controlled search, category, city and maximum-price filters plus Clear filters and empty-result states.

## BUG-004 Location selection

Root cause: Hyderabad was static text with no state or persistence.

Fix: city picker supports the local city list, stores `eventHubCity` in localStorage, dispatches a state-change event and updates event filters.

## BUG-005 Seats

Root cause: ticket selection only rendered general admission and had no seat API.

Fix: added seating tables in `003_local_demo.sql`, an event-seat API, and reserved-seat selection UI. If no database seat inventory is configured, the UI explicitly reports that instead of inventing seats.

## BUG-006 Full-width layout

Root cause: global layout did not explicitly guarantee full-width `html`, `body` and `#root` sizing.

Fix: added full-width root/layout rules, responsive location UI, filter controls and seat-grid breakpoints.

## BUG-007 Demo accounts

Fix: added `npm run demo:accounts`, environment-driven and repeatable. Accounts were created and verified locally without committing passwords.

## BUG-008 Navigation

Fix: added Ask AI and corrected login navigation; production build confirms route compilation.

## Verification

- `npm run lint`: passed
- `npm run test:api`: passed
- `npm run build`: passed
- `npm run db:check`: passed
- Demo login verification: 4/4 passed
- Browser screenshots and camera/seat interaction tests: not run because Playwright is not installed.

Additional verified fixtures:

- Demo login: admin, organizer, customer and staff all returned HTTP 200 with correct roles.
- Reserved seat API: `/api/events/demo-hyderabad-music-festival/seats` returned HTTP 200 with 96 seats.
- Demo account setup is repeatable and does not duplicate organizer membership or seat rows.
