# Project Roadmap - University Management System (ERP)

This roadmap outlines the phased delivery of the University ERP system, moving from foundational identity and registry to lifecycle workflows and financial operations.

## Phases

- [x] **Phase 1: Setup & Identity Foundation** - Establish the secure environment, RBAC, and organizational hierarchy.
- [x] **Phase 2: Academic Registry (Catalog)** - Define programs, courses, and the central academic catalog.
- [x] **Phase 3: Student Core (SIS)** - Implement central student records and the student self-service portal.
- [x] **Phase 4: Faculty & Staff Management** - Manage faculty profiles and departmental affiliations.
- [x] **Phase 5: Admissions Workflow** - Implement the application portal and administrative review process.
- [x] **Phase 6: Enrollment Engine** - Build the high-concurrency course registration system.
- [ ] **Phase 7: Academic Delivery (Attendance)** - Enable faculty-led attendance tracking and student monitoring.
- [ ] **Phase 8: Results & Transcripts** - Manage grade entry, GPA calculation, and transcript generation.
- [ ] **Phase 9: Financial Operations** - Handle fee invoicing, payment tracking, and financial reporting.

## Phase Details

### Phase 1: Setup & Identity Foundation
**Goal**: Establish the secure foundation and organizational structure.
**Depends on**: Nothing
**Requirements**: Internal (Setup, RBAC)
**Success Criteria**:
  1. Administrator can log in with secure credentials.
  2. Administrator can define university faculties and departments.
  3. Users are assigned roles (Admin, Faculty, Student) with appropriate permissions.
**Plans**: TBD
**UI hint**: yes

### Phase 2: Academic Registry (Catalog)
**Goal**: Define the courses and programs offered by the university.
**Depends on**: Phase 1
**Requirements**: ACAD-01
**Success Criteria**:
  1. Staff can create and list academic programs (e.g., BSc Computer Science).
  2. Staff can define courses with credits and prerequisites.
  3. Staff and students can browse a searchable course catalog.
**Plans**: TBD
**UI hint**: yes

### Phase 3: Student Core (SIS)
**Goal**: Manage central student records and identity.
**Depends on**: Phase 1
**Requirements**: SIS-01, SIS-02
**Success Criteria**:
  1. Staff can create and search student profiles with PII protection.
  2. Students can log in to their personal portal and view their profile data.
  3. Students can update their contact information via self-service.
**Plans**: TBD
**UI hint**: yes

### Phase 4: Faculty & Staff Management
**Goal**: Manage faculty profiles and assignments.
**Depends on**: Phase 1, Phase 2
**Requirements**: ACAD-02
**Success Criteria**:
  1. Administrator can create faculty profiles with department affiliations.
  2. Faculty can view their assigned department and personal record.
**Plans**: TBD
**UI hint**: yes

### Phase 5: Admissions Workflow
**Goal**: Handle the end-to-end application process for new students.
**Depends on**: Phase 1, Phase 2
**Requirements**: ADM-01, ADM-02
**Success Criteria**:
  1. Prospective students can submit applications and upload documents.
  2. Applicants can track the real-time status of their application.
  3. Admissions officers can review, verify documents, and issue decisions (Accept/Reject).
**Plans**: TBD
**UI hint**: yes

### Phase 6: Enrollment Engine
**Goal**: Facilitate high-concurrency course registration.
**Depends on**: Phase 2, Phase 3, Phase 4, Phase 5
**Requirements**: ENR-01
**Success Criteria**:
  1. Students can register for courses during open enrollment windows.
  2. System prevents overbooking (respects seat limits) using atomic transactions.
  3. Students can view their finalized semester schedule.
**Plans**: TBD
**UI hint**: yes

### Phase 7: Academic Delivery (Attendance)
**Goal**: Track student presence in academic activities.
**Depends on**: Phase 6
**Requirements**: ATT-01
**Success Criteria**:
  1. Faculty can log attendance for their assigned course sessions.
  2. Students can view their attendance history and percentage per course.
**Plans**: TBD
**UI hint**: yes

### Phase 8: Results & Transcripts
**Goal**: Manage academic performance records and official outputs.
**Depends on**: Phase 6
**Requirements**: GRAD-01
**Success Criteria**:
  1. Faculty can enter and lock grades for students in their courses.
  2. System automatically calculates GPA/CGPA based on defined weights.
  3. Students can download/print official transcript copies.
**Plans**: TBD
**UI hint**: yes

### Phase 9: Financial Operations
**Goal**: Manage student billing, payments, and financial health.
**Depends on**: Phase 5, Phase 6
**Requirements**: FIN-01, FIN-02
**Success Criteria**:
  1. System generates automated fee invoices based on enrollment and student status.
  2. Students can view their outstanding balance and payment history.
  3. Finance staff can generate reports on total collections and outstanding dues.
**Plans**: TBD
**UI hint**: yes

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Setup & Identity Foundation | 3/3 | Completed | 2026-04-06 |
| 2. Academic Registry (Catalog) | 2/2 | Completed | 2026-04-06 |
| 3. Student Core (SIS) | 2/2 | Completed | 2026-04-06 |
| 4. Faculty & Staff Management | 1/1 | Completed | 2026-04-06 |
| 5. Admissions Workflow | 1/1 | Completed | 2026-04-06 |
| 6. Enrollment Engine | 1/1 | Completed | 2026-04-06 |
| 7. Academic Delivery (Attendance) | 0/1 | Not started | - |
| 8. Results & Transcripts | 0/1 | Not started | - |
| 9. Financial Operations | 0/1 | Not started | - |
