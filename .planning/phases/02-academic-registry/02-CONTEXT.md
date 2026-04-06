# Phase 2: Academic Registry (Catalog) - Context

**Gathered:** 2026-04-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Defining the academic structure (Programs and Courses) for the University ERP. Completing the hierarchy: Faculty -> Department -> Program -> Course.

</domain>

<decisions>
## Implementation Decisions

### Academic Hierarchy
- **D-01:** Hierarchical model: Department -> Program -> Course.

### Course Identification
- **D-02:** Unique Course Codes (e.g., CS101) across the entire institution.

### Credit System
- **D-03:** Standard integer credit system (e.g., 3 credits per course).

### Access Control
- **D-04:** Catalog browsing is Public; Catalog management (CRUD) is restricted to Admin and Registrar roles.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project & Roadmap
- `.planning/PROJECT.md` — Project context and core value.
- `.planning/REQUIREMENTS.md` — v1 Requirements (ACAD-01).
- `.planning/ROADMAP.md` — Phase structure and success criteria.

### Phase 1 Results
- `.planning/phases/01-setup-identity-foundation/01-SUMMARY.md` — Base monorepo, infra, and identity results.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `OrganizationModule` in backend (Faculties and Departments).
- `Sidebar` and `Topbar` components in frontend.
- Keycloak RBAC setup.

### Established Patterns
- Prisma 7 with driver adapter (pg).
- Turborepo with tasks-based pipeline.
- Sidebar-heavy enterprise layout.

### Integration Points
- Backend: Expand `OrganizationModule`.
- Frontend: New pages for `/faculties`, `/departments`, `/programs`, `/courses`.

</code_context>

<specifics>
## Specific Ideas
- Searchable course catalog for students and staff.
- Tree-like navigation for organizational levels.

</specifics>

---

*Phase: 02-academic-registry*
*Context gathered: 2026-04-06*
