# Phase 4 Research: Faculty & Staff Management

## Objective
Implement a robust system for managing faculty members (staff), their profiles, departmental affiliations, and course assignments.

## Current State Analysis

### Schema Status
- `Faculty` currently exists as an organizational unit (e.g., Faculty of Engineering).
- `Department` exists under `Faculty`.
- `Program` exists under `Department`.
- `Course` exists under `Program`.
- `Student` and `StudentProfile` exist for student management.

### Missing Components
- **Staff Model**: No representation for the actual people (professors, lecturers, etc.).
- **Staff Profile**: No PII storage for staff members.
- **Affiliation**: No link between staff and their primary department.
- **Assignment**: No link between staff and the courses they teach.
- **RBAC**: Staff role needs to be fully integrated into the system.

## Proposed Changes

### Database Schema (Prisma)
1. **`Staff` Model**:
   - `id`: UUID
   - `keycloakId`: String (Unique) - Links to Keycloak identity.
   - `staffId`: String (Unique) - Institutional ID (e.g., FAC-123).
   - `designation`: Enum/String (Professor, Lecturer, etc.).
   - `departmentId`: Link to `Department`.
   - `status`: Enum (Active, Leave, Terminated).

2. **`StaffProfile` Model**:
   - Segregated PII (similar to `StudentProfile`).
   - `email`, `phone`, `address`, `bio`, etc.

3. **Course Assignment**:
   - `Course` model needs an optional link to `Staff` (Lecturer).
   - Or a many-to-many relationship if multiple lecturers can teach one course.
   - *Recommendation*: Start with 1:N (one lecturer per course) or N:M if required by future phases. The requirement says "course assignments" (plural).

### Backend Implementation
- `StaffModule`: New module for staff management.
- `StaffService`: CRUD for staff and profile.
- `StaffController`: Administrative endpoints for managing staff.
- `StaffProfileController`: Self-service for staff to manage their own profile.

### Frontend Implementation
- `/faculty`: Administrative view for listing and managing staff.
- `/portal/faculty`: Self-service portal for staff members to view their assignments and manage their profile.

## Challenges & Considerations
- **Naming Confusion**: "Faculty" is used as an organizational unit. I should use "Staff" or "FacultyMember" for the people to avoid name clashes in the code.
- **Identity Linkage**: Ensuring `keycloakId` is correctly synced during staff creation.
- **Assignment Logic**: Can a staff member teach a course outside their department? Usually yes.

## Next Steps
1. Finalize the schema changes.
2. Create Phase 4 Plan (04-01-PLAN.md).
