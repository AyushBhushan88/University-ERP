# Phase 3: Student Core (SIS) - Context

**Gathered:** 2026-04-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Establishing the core Student Information System (SIS). Managing student identities, PII (Personally Identifiable Information), and linking students to academic programs.

</domain>

<decisions>
## Implementation Decisions

### Data Privacy (PII)
- **D-01:** PII (Email, Phone, Address, DOB) is stored in a `StudentProfile` model with a 1:1 relation to the `Student` model.

### Keycloak Linking
- **D-02:** Use Keycloak's UUID as the `keycloakId` in the `Student` model for authentication linking.

### Enrollment Status
- **D-03:** Standard statuses: ACTIVE, SUSPENDED, GRADUATED, DROPPED.

### Self-Service
- **D-04:** Students can update their own profile (PII) but cannot change their `StudentID` or `Program` (Registrar only).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Roadmap
- `.planning/PROJECT.md` — Project context and core value.
- `.planning/REQUIREMENTS.md` — v1 Requirements (SIS-01, SIS-02).
- `.planning/ROADMAP.md` — Phase structure and success criteria.

### Phase 1 & 2 Results
- `.planning/phases/01-setup-identity-foundation/01-SUMMARY.md` — Base monorepo, infra, and identity results.
- `.planning/phases/02-academic-registry/02-SUMMARY.md` — Academic hierarchy results.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `PrismaService` for database access.
- `AuthGuard` and `RolesGuard` for RBAC.
- `api.ts` in frontend for standardized backend calls.

### Established Patterns
- Separate Keycloak and application databases.
- Hierarchical organizational CRUD.

### Integration Points
- Backend: New `StudentModule`.
- Frontend: New `/students` and `/portal/profile` pages.

</code_context>

<specifics>
## Specific Ideas
- Student ID auto-generation or manual input (Registrar's preference).
- Profile completion dashboard widget for students.

</specifics>

---

*Phase: 03-student-core*
*Context gathered: 2026-04-06*
