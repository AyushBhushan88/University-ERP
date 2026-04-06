---
phase: 2
slug: academic-registry
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-04-06
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest / supertest |
| **Config file** | vitest.config.ts |
| **Quick run command** | `npm run test -- -t catalog` |
| **Full suite command** | `npm run test` |
| **Estimated runtime** | ~10 seconds |

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | CATALOG | schema | `npx prisma validate` | ✅ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | CATALOG | unit | `npm run test -- -t ProgramService` | ✅ W0 | ⬜ pending |
| 02-01-03 | 01 | 1 | CATALOG | integration | `npm run test -- -t CatalogController` | ✅ W0 | ⬜ pending |

---

## Wave 0 Requirements

- [ ] `tests/catalog.test.ts` — stubs for Programs and Courses CRUD
- [ ] `apps/backend/prisma/migrations` — confirmed add_academic_catalog migration

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Breadcrumb Navigation | UI | UX check | Verify breadcrumb updates correctly: Home > Faculty > Dept > Program. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
