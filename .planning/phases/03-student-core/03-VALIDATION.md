---
phase: 3
slug: student-core
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-04-06
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest / supertest |
| **Config file** | vitest.config.ts |
| **Quick run command** | `npm run test -- -t sis` |
| **Full suite command** | `npm run test` |
| **Estimated runtime** | ~15 seconds |

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | SIS-01 | schema | `npx prisma validate` | ✅ W0 | ⬜ pending |
| 03-01-02 | 01 | 1 | SIS-01 | unit | `npm run test -- -t StudentService` | ✅ W0 | ⬜ pending |
| 03-01-03 | 01 | 1 | SIS-01 | integration | `npm run test -- -t StudentController` | ✅ W0 | ⬜ pending |
| 03-01-04 | 02 | 1 | SIS-02 | e2e | `npm run test:e2e -- -t StudentProfile` | ✅ W0 | ⬜ pending |

---

## Wave 0 Requirements

- [ ] `tests/sis.test.ts` — stubs for Student CRUD and PII management
- [ ] `apps/backend/prisma/migrations` — confirmed add_student_core migration

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Profile Editing | SIS-02 | UX check | Verify a student can edit their own profile but not their Program or StudentID. |
| Admin Search | SIS-01 | UX check | Test administrator filtering of students by status and program. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
