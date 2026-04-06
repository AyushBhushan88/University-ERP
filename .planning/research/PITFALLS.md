# Domain Pitfalls

**Domain:** University Management System (ERP)
**Researched:** 2025-04-06

## Critical Pitfalls

Mistakes that cause rewrites or major project failures.

### Pitfall 1: Data Migration "Dirty Data" Nightmare
**What goes wrong:** Migrating years of inconsistent legacy student records into a new clean schema.
**Why it happens:** Legacy systems often allow "manual overrides" or lack strict validation (e.g., duplicate student IDs).
**Consequences:** Broken transcripts, duplicate billing, and lost student history.
**Prevention:** Invest in a dedicated data audit/cleansing phase *before* migration starts.
**Detection:** High error rates during test migrations or reconciliation mismatches.

### Pitfall 2: The "Customization Trap" (Overtaking Product)
**What goes wrong:** Re-implementing every niche manual process from a 30-year-old faculty department in the new code.
**Why it happens:** Resistance from staff to change existing workflows ("This is how we've always done it").
**Consequences:** High maintenance debt, inability to upgrade the platform, and "spaghetti code."
**Prevention:** Practice **Business Process Reengineering (BPR)**—re-evaluate the process before building the feature.
**Detection:** Features that require highly specific, non-generic logic for only one department.

### Pitfall 3: Peak Load Failure (Registration Day)
**What goes wrong:** The system crashes on registration day when 10,000+ students attempt to register simultaneously.
**Why it happens:** Inefficient SQL queries, lack of caching, and unscaled infrastructure for burst loads.
**Consequences:** Major reputational damage and administrative chaos.
**Prevention:** Cloud-native architecture (auto-scaling), database read-replicas, and performance testing for 10x expected peak.

## Moderate Pitfalls

### Pitfall 1: Integration Spaghetti
**What goes wrong:** Brittle point-to-point connections between the ERP and other tools (LMS, Payment, Library).
**Prevention:** API-first design and an Event Bus/Middleware layer to decouple components.

### Pitfall 2: Desktop-Only UX
**What goes wrong:** Designing complex forms that students struggle to use on mobile devices.
**Prevention:** "Mobile-First" design approach for student-facing portals.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| **Admissions** | "Shadow" systems | Ensure all staff are onboarded and manual Excel sheets are deprecated. |
| **Enrollment** | Concurrent writes | Use atomic transactions or optimistic locking for course seat allocation. |
| **Finance** | Audit trail loss | Implement strict logging for every financial state change from day one. |

## Sources

- [Common ERP Implementation Failures (Higher Ed Focus)](https://erpsoftwareblog.com)
- [Managing University ERP Complexity (CIO.com)](https://cio.com)
- [Avoid Customization Traps (Gartner)](https://gartner.com)
