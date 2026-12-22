# Bug Report

| ID | Severity | Description | Fix/status |
|---|---|---|---|
| BUG-001 | Medium | Protected management router intercepted public `/api/ai/status` and returned 401. | Fixed by mounting public AI routes before protected management routes; API test passes. |
| BUG-002 | Medium | Initial test runner used child processes blocked by the local sandbox. | Replaced with single-process tests and importable `server/app.js`. |
| BUG-003 | Low | Browser E2E suite has no installed Playwright dependency. | Blocked; install/configure Playwright before browser testing. |
