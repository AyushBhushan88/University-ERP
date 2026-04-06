# Phase 1: Setup & Identity Foundation - Context

**Gathered:** 2026-04-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Establishing the secure foundation and organizational hierarchy for the University ERP. This includes setting up the identity provider (Keycloak), defining the core RBAC roles, and creating the organizational structure (Faculties, Departments).

</domain>

<decisions>
## Implementation Decisions

### UI Layout
- **D-01:** Sidebar-heavy enterprise layout (Standard for ERP systems) to handle high navigation density.

### Authentication
- **D-02:** Keycloak OIDC integration (Standard for institutional security and SSO readiness).

### Organizational Hierarchy
- **D-03:** Standard 3-level hierarchy: Faculty -> Department -> Program.

### Identity & RBAC
- **D-04:** Core roles: Admin, Faculty, Student, Registrar, Finance.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Roadmap
- `.planning/PROJECT.md` — Project context and core value.
- `.planning/REQUIREMENTS.md` — v1 Requirements (SIS-01, SIS-02).
- `.planning/ROADMAP.md` — Phase structure and success criteria.

### Research
- `.planning/research/STACK.md` — Prescriptive stack (Next.js, NestJS, Keycloak).
- `.planning/research/ARCHITECTURE.md` — Component boundaries and data flow.
- `.planning/research/SUMMARY.md` — Executive summary and findings.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None (Greenfield project).

### Established Patterns
- Modular Monolith (recommended in research).

### Integration Points
- Root application setup and authentication provider.

</code_context>

<specifics>
## Specific Ideas
- Focus on "Single Source of Truth" for identity and organizational definitions.

</specifics>

<deferred>
## Deferred Ideas
- AI Success Analytics (Phase 6+)
- Blockchain Credentials (Phase 6+)

</deferred>

---

*Phase: 01-setup-identity-foundation*
*Context gathered: 2026-04-06*
