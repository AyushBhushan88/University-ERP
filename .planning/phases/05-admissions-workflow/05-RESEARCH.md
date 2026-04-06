# Phase 5 Research: Admissions Workflow

## Objective
Implement an end-to-end admission process, from online application submission by prospective students to administrative review and final decision-making.

## Requirements
- **ADM-01**: Online Admission Portal (submission, document upload, tracking).
- **ADM-02**: Administrative workflow (verification, decision making).

## Current State Analysis

### Schema Status
- `Student` and `StudentProfile` exist but represent *admitted* students.
- `Program` exists for selection in the application.
- No model currently exists for `Application` or `ProspectiveStudent`.

### Missing Components
- **Application Model**: Track applicant details, selected program, and status.
- **Application Documents**: Storage for uploaded transcripts, IDs, etc.
- **Application Status**: Enum (SUBMITTED, UNDER_REVIEW, MORE_INFO_REQUIRED, ACCEPTED, REJECTED).
- **Public/Protected Routes**: Admissions portal needs to be accessible to guests (or specifically registered applicants).

## Proposed Architecture

### 1. Database Schema (Prisma)
- **`ApplicationStatus` Enum**: `SUBMITTED`, `UNDER_REVIEW`, `ACCEPTED`, `REJECTED`, `WITHDRAWN`.
- **`Application` Model**:
  - `id`: UUID
  - `applicantName`: String (or link to a basic Profile)
  - `email`: String (Unique per application cycle)
  - `programId`: Link to `Program`.
  - `status`: `ApplicationStatus`.
  - `documents`: JSON or 1:N link to `Document` model.
  - `reviewNotes`: String (Internal).

### 2. Backend Implementation (NestJS)
- **`AdmissionsModule`**: New module.
- **`AdmissionsService`**: 
  - `submitApplication(data)`: Create new application.
  - `getApplications(filters)`: Admin view of all applicants.
  - `updateStatus(id, status, notes)`: Admin workflow.
  - `convertToStudent(applicationId)`: Logic to graduate an accepted applicant to a `Student` record.

### 3. Frontend Implementation (Next.js)
- **Public Portal (`/admissions/apply`)**: Public-facing form for new applicants.
- **Applicant Tracking (`/admissions/status`)**: Simple lookup for application status.
- **Admin Dashboard (`/admissions/admin`)**: Table for admissions officers to review and decide on applications.

## Challenges & Considerations
- **File Storage**: Where to store uploaded documents? 
  - *Initial Implementation*: Placeholder URLs or Base64 (for small files) in DB, or simple disk storage.
- **Security**: Public application submission vs. protected admin review.
- **Identity**: Do applicants need Keycloak accounts *before* they apply? 
  - *Recommendation*: Use simple email-based tracking for the application phase, and create Keycloak accounts only upon acceptance (Phase 5/6 transition).

## Next Steps
1. Finalize the `Application` model.
2. Create Phase 5 Plan (05-01-PLAN.md).
