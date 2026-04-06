---
phase: 1
slug: setup-identity-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-06
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest / jest / supertest |
| **Config file** | vitest.config.ts / jest.config.js |
| **Quick run command** | `npm test -- -t auth` |
| **Full suite command** | `npm test` |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm test -- -t auth`
- **After every plan wave:** Run `npm test`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | SETUP | unit | `npm run build` | ✅ W0 | ✅ done |
| 01-01-02 | 01 | 1 | INFRA | integration | `docker compose ps` | ✅ W0 | ✅ done |
| 01-01-03 | 01 | 1 | AUTH | integration | `curl -s http://localhost:8080` | ✅ W0 | ✅ done |

---

## Wave 0 Requirements

- [x] `tests/auth.test.ts` — stubs for Authentication and RBAC
- [x] `tests/setup.test.ts` — stubs for Organizational Hierarchy
- [ ] `npm install vitest supertest` — if no framework detected

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Keycloak Redirect | AUTH | Browser flow | Check redirect to Keycloak login page on unauthenticated access. |
| Admin UI Access | SETUP | Visual check | Confirm sidebar layout and navigation in browser. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
