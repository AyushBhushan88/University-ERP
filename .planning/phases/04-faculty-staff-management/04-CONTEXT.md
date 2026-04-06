# Phase 4 Context: Faculty & Staff Management

## Status
- **Phase**: 4
- **Current Goal**: Implement Faculty/Staff management.
- **Progress**: Research complete. Ready for planning.

## Key Information
- **Requirement**: ACAD-02
- **Objective**: Staff can create faculty profiles, assign them to departments, and assign them to courses.
- **Constraints**: Use `Staff` and `StaffProfile` to distinguish people from organizational `Faculty` units.
- **Success Criteria**:
  1. Administrator can create faculty profiles with department affiliations.
  2. Faculty can view their assigned department and personal record.

## Technical Context
- **Models to Add**: `Staff`, `StaffProfile`, `StaffStatus` enum, `StaffDesignation` enum.
- **Relations**: 
  - `Staff` -> `Department` (1:N)
  - `Staff` -> `Course` (1:N or N:M) - Need to decide.
  - `Staff` -> `StaffProfile` (1:1)
  - `Staff` -> Keycloak (via `keycloakId`)

## Decisions
- [x] Use `Staff` model name instead of `FacultyMember` for brevity and clarity against `Faculty` unit.
- [ ] Decide on `Staff` to `Course` relation cardinality.

## Links
- [RESEARCH.md](./04-RESEARCH.md)
